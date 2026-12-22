const express = require("express");
const {
  getCategoryPrediction,
  askAiAssistant,
} = require("../services/aiService");
const Expense = require("../models/Expense");

const router = express.Router();

// POST /api/ai/categorize
router.post("/categorize", async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) {
      return res.status(400).json({ message: "Description is required" });
    }

    const category = await getCategoryPrediction(description);
    res.status(200).json({ category });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/ai/chat
router.post("/chat", async (req, res) => {
  try {
    const { message, userId } = req.body;
    const expenses = await Expense.find(userId ? { user: userId } : {});
    const reply = await askAiAssistant(message, expenses);
    res.status(200).json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// THIS LINE IS CRITICAL:
module.exports = router;
