import express from "express";

import {
  runExtractionChain
} from "../chains/extractionChain.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { jd, cv } = req.body;

    if (!jd || !cv) {
      return res.status(400).json({
        error: "jd and cv required"
      });
    }

    const result =
      await runExtractionChain(jd, cv);

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

export default router;