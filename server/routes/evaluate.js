import express from "express";

import {
  runEvaluationChain
} from "../chains/evaluationChain.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        error:
          "question and answer required"
      });
    }

    const result =
      await runEvaluationChain(
        question,
        answer
      );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

export default router;