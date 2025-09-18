import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Speech-to-Text API running");
});

// placeholder endpoint for future server-side transcription
app.post("/transcribe", (req, res) => {
  res.json({ text: "Server transcription coming soon..." });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
