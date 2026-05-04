const API_BASE = "http://localhost:8000";
const WS_BASE = "ws://localhost:8000";

// --- Boot Animation ---

const bootLogs = [
    "Initializing Python kernel...",
    "Mounting virtual drive endpoints...",
    "Establishing FastAPI connections...",
    "Loading NumPy math libraries...",
    "Warming up Librosa acoustic engine...",
    "Calibrating Psutil system monitors...",
    "Applying Midnight Tactical theme texture...",
    "System Ready. Launching Nexus OS UI..."
];

async function startBoot() {
    const logContainer = document.getElementById('boot-log');
    for (const msg of bootLogs) {
        const p = document.createElement('p');
        p.textContent = `> ${msg}`;
        logContainer.appendChild(p);
        logContainer.scrollTop = logContainer.scrollHeight;
        await new Promise(r => setTimeout(r, 600));
    }
    
    document.getElementById('boot-overlay').classList.add('hidden');
    document.getElementById('main-ui').classList.remove('hidden');
    initTopology();
}

// --- Theme Management ---

function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('theme-midnight')) {
        body.classList.remove('theme-midnight');
        body.classList.add('theme-clean');
    } else {
        body.classList.remove('theme-clean');
        body.classList.add('theme-midnight');
    }
}

// --- Module Navigation ---

function switchModule(moduleId) {
    document.querySelectorAll('.module').forEach(m => m.classList.add('hidden'));
    document.getElementById(moduleId).classList.remove('hidden');
}

// --- 1. Data Nexus ---

async function analyzeData() {
    const fileInput = document.getElementById('data-file');
    if (!fileInput.files[0]) return alert("Select a file");

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    try {
        const res = await fetch(`${API_BASE}/api/data/analyze`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();
        document.getElementById('data-output').innerHTML = `
            <pre>${JSON.stringify(data.summary, null, 2)}</pre>
            <p><strong>Anomalies:</strong> ${data.anomalies.join(', ') || 'None'}</p>
        `;
    } catch (e) {
        console.error(e);
    }
}

// --- 2. Acoustic Processor ---

async function processAudio() {
    const fileInput = document.getElementById('audio-file');
    if (!fileInput.files[0]) return alert("Select an audio file");

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    try {
        const res = await fetch(`${API_BASE}/api/acoustic/process`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();
        document.getElementById('acoustic-output').innerHTML = `
            <p><strong>MFCC Signature (Mean):</strong></p>
            <div style="font-size: 0.8rem">${data.mfcc_signature.join(', ')}</div>
        `;
    } catch (e) {
        console.error(e);
    }
}

// --- 3. Trajectory Simulator ---

async function simulateTrajectory() {
    const params = {
        velocity: parseFloat(document.getElementById('velocity').value),
        angle: parseFloat(document.getElementById('angle').value),
        mass: parseFloat(document.getElementById('mass').value),
        drag_coeff: parseFloat(document.getElementById('drag').value)
    };

    try {
        const res = await fetch(`${API_BASE}/api/physics/trajectory`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });
        const data = await res.json();
        drawTrajectory(data.points);
    } catch (e) {
        console.error(e);
    }
}

function drawTrajectory(points) {
    const canvas = document.getElementById('trajectory-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (points.length === 0) return;

    ctx.strokeStyle = '#00d4ff';
    ctx.beginPath();
    
    const scale = 2; // Simple scaling
    points.forEach((p, i) => {
        const x = p.x * scale;
        const y = canvas.height - (p.y * scale);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
}

// --- 4. Topology Dashboard ---

function initTopology() {
    const ws = new WebSocket(`${WS_BASE}/ws/topology`);
    const history = document.getElementById('topology-history');

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        document.getElementById('cpu-usage').textContent = `${data.cpu}%`;
        document.getElementById('mem-usage').textContent = `${data.memory}%`;
        
        const p = document.createElement('div');
        p.textContent = `[${new Date().toLocaleTimeString()}] CPU: ${data.cpu}% | MEM: ${data.memory}%`;
        history.prepend(p);
        if (history.children.length > 10) history.removeChild(history.lastChild);
    };
}

// Start sequence
window.onload = startBoot;
