import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Correct client setup
const genAI = new GoogleGenerativeAI("AIzaSyCnC5lfOck-LIsbZwb2NgmjqfPlPOi1yHA");

app.post("/chat", async (req, res) => {
  try {
    const { question } = req.body;

    // ✅ Create model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // ✅ Ask Gemini
    const result = await model.generateContent(question);

    // ✅ Extract text safely
    let answer =
      result.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "⚠️ Sorry, I couldn’t generate a response.";

    res.json({ answer });
  } catch (err) {
    console.error("❌ Error while generating content:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
