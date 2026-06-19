import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import analyzeRoute from "./routes/analyze.js";
import questionsRoute from "./routes/questions.js";
import evaluateRoute from "./routes/evaluate.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(
  express.json({
    limit: "2mb"
  })
);

app.get("/", (req, res) => {
  res.json({
    status: "running",
    app: "TalentLens API"
  });
});

app.use("/api/analyze", analyzeRoute);
app.use("/api/questions", questionsRoute);
app.use("/api/evaluate", evaluateRoute);

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal Server Error"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;