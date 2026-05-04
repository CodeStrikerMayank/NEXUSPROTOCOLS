# Nexus OS: Engineering & Analytics Workspace

## 1. Project Overview & Initialization Sequence

Nexus OS is a browser-accessible, Python-driven operating system designed for hardcore data analysis, signal processing, and physics simulations. Optimized for 8GB RAM environments, it provides a high-performance workspace for technical engineering tasks.

### Boot Animation
The system features a mandatory startup sequence that simulates the deep linking between the frontend and the Python kernel. Upon launch, the UI displays a terminal animation executing the following steps:
- Initializing Python kernel...
- Mounting virtual drive endpoints...
- Establishing FastAPI connections...
- Loading NumPy math libraries...
- Warming up Librosa acoustic engine...
- Calibrating Psutil system monitors...
- Applying Midnight Tactical theme texture...
- System Ready.

Once the sequence completes, the graphical interface snaps into place, granting access to the core engineering modules.

## 2. OS Texture Themes (UI/UX)

Nexus OS utilizes a dynamic CSS variable theme engine, allowing users to toggle between two distinct texture environments:

- **Theme 1: Midnight Tactical**
  - **Colors:** Deep Space Navy (#000814) and Electric Cyan (#00d4ff).
  - **Texture:** Features subtle CRT scanline overlays and sharp, monospace grid alignments for a high-tech terminal feel.
- **Theme 2: Clean Analytic**
  - **Colors:** Muted Charcoal (#1e1e1e), Soft Slate Blue (#4a5568), and Crisp White.
  - **Texture:** Soft shadows and rounded corners, optimized for clarity and resembling a modern data science IDE.

## 3. Core Engineering Modules

The workspace is divided into four primary applications:

- **Universal Data Nexus:** Handles local CSV/JSON ingestion. It utilizes **Pandas** for data cleaning (automatic null handling) and generates detailed statistical summaries and anomaly detection metrics using Z-score analysis.
- **VoicePrint Acoustic Processor:** A signal processing suite that ingests audio files. It uses **Librosa** and **Scipy** to extract Mel-Frequency Cepstral Coefficients (MFCCs), creating unique biometric voice signatures.
- **Tactical Trajectory Simulator:** A physics engine powered by **NumPy**. it calculates ballistic arcs, accounting for velocity, angle, mass, and drag. The outputted 3D coordinate arrays are rendered in real-time on the frontend Canvas.
- **Live Topology Dashboard:** A real-time system monitor that uses **Psutil** via WebSockets to stream CPU and Memory consumption, ensuring the system remains within its 8GB hardware optimization limits.

## 4. Execution Plan (Achieving Fine Working Status)

To deploy and run Nexus OS flawlessly, follow these terminal instructions:

1. **Initialize the project directory:**
   ```bash
   mkdir NexusOS
   cd NexusOS
   ```

2. **Create and activate the virtual environment using uv:**
   ```bash
   uv venv
   # On Windows:
   .venv\Scripts\activate
   # On Linux/macOS:
   source .venv/bin/activate
   ```

3. **Install the required modules:**
   ```bash
   uv add fastapi uvicorn pandas numpy librosa scikit-learn psutil python-multipart
   ```

4. **Boot the FastAPI server:**
   ```bash
   uvicorn main:app --reload
   ```

5. **Access the OS:**
   Open your browser and navigate to `http://localhost:8000` to trigger the codebase linking animation and enter the workspace.
