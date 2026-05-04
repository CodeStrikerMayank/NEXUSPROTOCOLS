Role: Act as a Senior Systems Architect and Expert Technical Writer.

Task: Generate a comprehensive, highly technical, and production-ready README.md for my project, "Nexus OS: Engineering & Analytics Workspace".

Anti-Hallucination Directives (STRICT):

Do NOT invent features, libraries, or tools not explicitly listed below.

Do NOT include any references to LLMs, generative AI, Ollama, Node.js backends, or the MERN stack.

The tech stack is STRICTLY: Python 3.x, FastAPI, Uvicorn, Pandas, NumPy, Librosa, Scikit-learn, Psutil for the backend, and vanilla HTML/JS/CSS for the frontend.

The project is optimized for an 8GB RAM environment.

The README must be structured with the following exact sections:

1. Project Overview & Initialization Sequence

Define Nexus OS as a browser-accessible, Python-driven operating system designed for hardcore data analysis, signal processing, and physics simulations.

Boot Animation (Crucial Feature): Describe the mandatory startup sequence. The UI must first display a split-screen terminal animation simulating backend linking (e.g., "Initializing Python kernel...", "Mounting virtual drive endpoints...", "Establishing FastAPI connections...") before the graphical UI snaps into place.

2. OS Texture Themes (UI/UX)

Explain the dynamic CSS variable theme engine that allows switching between two highly polished texture environments:

Theme 1: Midnight Tactical. Colors: Deep Space Navy (#000814) and Electric Cyan (#00d4ff). Texture: Subtle CRT scanline overlays and sharp, monospace grid alignments.

Theme 2: Clean Analytic. Colors: Muted Charcoal (#1e1e1e), Soft Slate Blue (#4a5568), and Crisp White. Texture: Soft shadows, rounded corners, resembling a modern data science IDE (like Jupyter).

3. Core Engineering Modules
Detail the four primary applications operating within the OS:

Universal Data Nexus: Ingests local CSV/JSON files, utilizes pandas for data cleaning (null handling), and generates statistical summaries and anomaly detection metrics.

VoicePrint Acoustic Processor: Ingests audio, utilizes librosa and scipy to extract Mel-Frequency Cepstral Coefficients (MFCCs), and maps array data for biometric voice signatures.

Tactical Trajectory Simulator: Utilizes pure numpy math to calculate ballistic arcs, drag, and intercept vectors, outputting 3D coordinate arrays for frontend WebGL/Canvas rendering.

Live Topology Dashboard: Utilizes psutil via WebSockets to stream precise, real-time CPU and Memory consumption to monitor the 8GB hardware limit.

4. Execution Plan (Achieving Fine Working Status)
Provide the exact, step-by-step terminal instructions required to clone, build, and run the system flawlessly using the uv package manager:

Initialize the project directory.

Create and activate the virtual environment using uv venv.

Install the required modules using uv add fastapi uvicorn pandas numpy librosa scikit-learn psutil python-multipart.

Boot the FastAPI server via uvicorn main:app --reload.

Launch the index.html file to trigger the codebase linking animation and access the OS.