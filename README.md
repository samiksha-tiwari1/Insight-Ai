## InsightAI — Local Log & System Intelligence Engine

Turn raw logs, metrics, and technical data into clear, human-readable intelligence — fully offline, powered by a local LLM.

⸻

### UI Preview

 ![InsightAI UI](assets/ui.png)

⸻

### Overview

Modern systems generate massive amounts of logs, metrics, alerts, and reports — but interpreting them still requires human expertise.

InsightAI is a local AI-powered system that acts as a technical analyst for your data.

Paste logs, upload files, or drop system metrics, and InsightAI converts them into:
	•	Structured Incident Reports
	•	Clear Summaries
	•	Root Cause Explanations
	•	Cleaned Log Outputs
	•	Actionable Bullet Insights

All of this runs entirely offline on your machine using Ollama and an open-source LLM.

No cloud. No API costs. No data leaving your system.

⸻

### Architecture (Conceptual)

User Input (Logs / Files / Text)
            │
            ▼
      Frontend (HTML/CSS/JS)
            │
            ▼
     Node.js Backend (Express)
            │
            ▼
      Ollama Local LLM Engine
            │
            ▼
  Structured Human Explanation
            │
            ▼
  Display + Persistent History

InsightAI behaves like a system analyst, not a chatbot.

⸻

### Key Features

- Multi-Mode Intelligence

Switch between Incident Report, Summary, Root Cause, Log Cleaning, and Bullet Mode.

- Unified Input System

Paste text, drag & drop files, or upload — all from the same input box.

- AI That Explains, Not Chats

Structured, professional outputs designed for engineers and analysts.

- ChatGPT-Style History

Expandable analysis history stored locally in the browser.

- Dark / Light Mode

Clean, distraction-free interface.

🔒 Fully Offline

Runs completely on your machine using a local LLM via Ollama.

⸻

### Tech Stack

Layer	       Technology	                     Role
Frontend	 HTML, CSS, Vanilla JS	    UI, file handling, history, theme
Backend	      Node.js + Express	        API layer, prompt handling
AI Engine	 Ollama + Qwen/Llama	        Local language model inference


⸻

### System Workflow
	1.	User pastes logs or uploads a file
	2.	Frontend sends the content to the backend
	3.	Backend formats a structured analysis prompt
	4.	Ollama processes the prompt locally
	5.	InsightAI displays the interpreted result
	6.	Result is stored in history for later reference

⸻

### API Endpoint

POST /analyze

Request Body

{
  "data": "raw logs or system data"
}

Response

{
  "result": "structured explanation"
}


⸻

### Installation

Prerequisites
	•	Node.js (v18+)
	•	Ollama

Install an LLM:

ollama pull qwen2:1.5b


⸻

▶ Run Backend

cd backend
npm install
node server.js

Backend runs at:

http://localhost:3001


⸻

▶ Run Frontend

Open directly in browser:

simple-frontend/index.html

No build tools. No frameworks.

⸻

### Project Structure

insight-ai/
│
├── backend/
│   └── server.js        # Express API for Ollama interaction
│
├── simple-frontend/
│   ├── index.html       # UI
│   └── style.css        # Styling
│
├── README.md
└── requirements.txt


⸻


### Real-World Use Cases

InsightAI is useful wherever raw technical data needs interpretation:
	•	AML transaction monitoring logs
	•	BGP / networking event logs
	•	Server CPU / memory metrics
	•	System error reports
	•	Security alerts
	•	DevOps monitoring outputs

⸻

 Roadmap
	•	Deploy as hosted web app
	•	Add authentication layer
	•	Handle large log files
	•	Export reports as PDF

⸻

### Why This Project Stands Out

This is not a demo chatbot.

InsightAI demonstrates:
	•	Local LLM integration
	•	Practical AI system design
	•	Real-world log intelligence use case
	•	Clean UI without frameworks
	•	Full-stack thinking (UI + API + AI engine)

A strong showcase of applied AI engineering, not theoretical ML.


⸻

👤 Author

Samiksha Tiwari