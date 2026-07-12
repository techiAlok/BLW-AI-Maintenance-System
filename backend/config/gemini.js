import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment variables. AI operations will fail fallback checks.");
}

// Initializing the official Google Gen AI SDK client instance
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default ai;