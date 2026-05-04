import asyncio
import os
import time
import psutil
import numpy as np
import pandas as pd
import librosa
from fastapi import FastAPI, WebSocket, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Nexus OS Backend")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Models ---

class TrajectoryParams(BaseModel):
    velocity: float
    angle: float
    mass: float
    drag_coeff: float

class DataSummary(BaseModel):
    columns: List[str]
    summary: dict
    anomalies: List[int]

# --- 1. Universal Data Nexus ---

@app.post("/api/data/analyze", response_model=DataSummary)
async def analyze_data(file: UploadFile = File(...)):
    if not file.filename.endswith(('.csv', '.json')):
        raise HTTPException(status_code=400, detail="Invalid file type. Only CSV and JSON are supported.")
    
    try:
        if file.filename.endswith('.csv'):
            df = pd.read_csv(file.file)
        else:
            df = pd.read_json(file.file)
        
        # Data Cleaning: Handle nulls
        df = df.fillna(df.mean(numeric_only=True))
        
        summary = df.describe().to_dict()
        
        # Simple Anomaly Detection using Z-Score on numeric columns
        numeric_df = df.select_dtypes(include=[np.number])
        anomalies = []
        if not numeric_df.empty:
            z_scores = np.abs((numeric_df - numeric_df.mean()) / numeric_df.std())
            anomalies = z_scores[(z_scores > 3).any(axis=1)].index.tolist()
            
        return {
            "columns": df.columns.tolist(),
            "summary": summary,
            "anomalies": anomalies
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- 2. VoicePrint Acoustic Processor ---

@app.post("/api/acoustic/process")
async def process_audio(file: UploadFile = File(...)):
    # In a real scenario, we'd save the temp file or use a buffer
    # librosa prefers a file path or a floating-point time series
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        buffer.write(await file.read())
    
    try:
        y, sr = librosa.load(temp_path)
        # Extract MFCCs
        mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
        mfccs_mean = mfccs.mean(axis=1).tolist()
        
        os.remove(temp_path)
        return {"mfcc_signature": mfccs_mean, "sample_rate": sr}
    except Exception as e:
        if os.path.exists(temp_path):
            os.remove(temp_path)
        raise HTTPException(status_code=500, detail=str(e))

# --- 3. Tactical Trajectory Simulator ---

@app.post("/api/physics/trajectory")
async def calculate_trajectory(params: TrajectoryParams):
    g = 9.81  # gravity
    dt = 0.05 # time step
    
    # Simple ballistic with drag (linear approximation for demo)
    vx = params.velocity * np.cos(np.radians(params.angle))
    vy = params.velocity * np.sin(np.radians(params.angle))
    
    x, y = 0.0, 0.0
    points = []
    
    t = 0
    while y >= 0 and t < 100: # 100s limit
        points.append({"x": float(x), "y": float(y), "t": float(t)})
        
        # Accelerations
        ax = -(params.drag_coeff / params.mass) * vx
        ay = -g - (params.drag_coeff / params.mass) * vy
        
        # Update velocities
        vx += ax * dt
        vy += ay * dt
        
        # Update positions
        x += vx * dt
        y += vy * dt
        t += dt
        
    return {"points": points}

# --- 4. Live Topology Dashboard (WebSocket) ---

@app.websocket("/ws/topology")
async def topology_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            cpu = psutil.cpu_percent()
            memory = psutil.virtual_memory().percent
            # Check 8GB limit status (assuming we know the total)
            total_gb = psutil.virtual_memory().total / (1024**3)
            
            await websocket.send_json({
                "cpu": cpu,
                "memory": memory,
                "total_gb": round(total_gb, 2),
                "timestamp": time.time()
            })
            await asyncio.sleep(1)
    except Exception as e:
        print(f"WebSocket closed: {e}")

# Serve frontend
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
