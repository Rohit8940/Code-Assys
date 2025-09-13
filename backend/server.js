// backend/server.js
import express from "express";
import cors from "cors";
import { spawn } from "child_process";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run-agent", (req, res) => {
  const { user_prompt } = req.body;

  // Run the Python agent script
  const python = spawn("python", ["agent_runner.py", user_prompt]);

  let output = "";
  python.stdout.on("data", (data) => {
    output += data.toString();
  });

  python.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
  });

  python.on("close", (code) => {
    res.json({ result: output });
  });
});

app.listen(8000, () => {
  console.log("🚀 Node backend running at http://localhost:8000");
});
