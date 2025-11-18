import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import GeminiService from "./GeminiService.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {
  try {
    const userInput = req.body.user_input;
    const answer = await GeminiService.askGemini(userInput);

    res.json({ answer });   // returns JSON string from Gemini
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "AI processing failed" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Backend server running on port 3000");
});
