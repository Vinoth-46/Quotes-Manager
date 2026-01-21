import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Schema & Model
const quoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
  },
  { timestamps: true }
);

const Quote = mongoose.model("Quote", quoteSchema);

// Test API
app.get("/", (req, res) => {
  res.send("Hello guys");
});

// GET all quotes
app.get("/api/quotes", async (req, res) => {
  try {
    const quotes = await Quote.find().sort({createdAt:-1});
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch quotes" });
  }
});

// POST a new quote
app.post("/api/quotes", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    const newQuote = new Quote({ text: text.trim() });
    await newQuote.save();

    res.status(201).json(newQuote);
  } catch (err) {
    res.status(500).json({ error: "Failed to save quote" });
  }
});

// PUT update a quote by ID
app.put("/api/quotes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid quote ID" });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    const updated = await Quote.findByIdAndUpdate(
      id,
      { text: text.trim() },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Quote not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update quote" });
  }
});

// DELETE a quote by ID
app.delete("/api/quotes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid quote ID" });
    }

    const deleted = await Quote.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Quote not found" });
    }

    res.status(200).json({ message: "Quote deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete quote" });
  }
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected successfully"))
  .catch((err) => {
    console.error(`MongoDB Connection Error: ${err.message}`);
    process.exit(1);
  });

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
