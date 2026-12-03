import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { formatNote } from "./utils.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const Note = mongoose.model("Note", new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}));

app.get("/health", (_, res) => res.json({ status: "ok", version: "1.0.0" }));

app.get("/api/notes", async (_, res) => {
  const notes = await Note.find().sort({ createdAt: -1 }).limit(20);
  res.json(notes);
});

app.post("/api/notes", async (req, res) => {
  try {
    const note = await Note.create({ text: formatNote(req.body.text) });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API live on ${PORT}`)))
  .catch((err) => console.error("DB Error:", err));
  