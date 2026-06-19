import express from "express";

import {
  runQuestionChain
} from "../chains/questionChain.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { analysis } = req.body;

    if (!analysis) {
      return res.status(400).json({
        error: "analysis required"
      });
    }

    const result =
      await runQuestionChain(analysis);

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

export default router;