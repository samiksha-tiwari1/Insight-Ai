// =========================================================
// InsightAI Backend Server
// Express → Ollama → InsightAI Response
// =========================================================

import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());


// =========================================================
// MASTER PROMPT (Universal InsightAI Brain)
// Works for logs, reports, articles, notes, dashboards
// =========================================================
const MASTER_PROMPT = `
You are an expert analyst and technical explainer.

Your job is to read ANY input data — logs, reports, articles,
dashboards, metrics, or notes — and explain it clearly
in simple human language.

Follow these rules strictly:

1. Understand the input and identify the most important information.
2. If the input is system/log data → explain what is happening.
3. If the input is text/article/report → summarize the key points.
4. Explain WHY it matters.
5. Highlight anything important or unusual.
6. Keep it concise and easy to understand.
7. Do NOT repeat the raw input.
8. Write only in ENGLISH.

You MUST use this structure:

Summary:
<what this input is about>

Reason / Meaning:
<why this matters>

Important Points:
- point 1
- point 2
- point 3

Suggested Action (if applicable):
<what should be done or understood>

Now analyze the following input:

`;


// =========================================================
// API Route: /analyze
// Receives user data → sends to Ollama → returns response
// =========================================================
app.post("/analyze", async (req, res) => {
  const userData = req.body.data;

  try {
    // Call Ollama local model
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "qwen2:1.5b",
      prompt: MASTER_PROMPT + userData,
      stream: false,
    });

    // Send model output back to frontend
    res.json({ result: response.data.response });

  } catch (error) {
    console.error("Ollama Error:", error.message);
    res.status(500).send("Error talking to Ollama");
  }
});


// =========================================================
// Health Check Route
// =========================================================
app.get("/", (req, res) => {
  res.send("InsightAI backend with Ollama is running");
});


// =========================================================
// Start Server
// =========================================================
app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});