import axios from "axios";

const API_BASE =
  "http://localhost:5000/api";

export async function analyzeResume(data) {
  const response = await axios.post(
    `${API_BASE}/analyze`,
    data
  );

  return response.data;
}

export async function generateQuestions(
  analysis
) {
  const response = await axios.post(
    `${API_BASE}/questions`,
    {
      analysis
    }
  );

  return response.data;
}

export async function evaluateAnswer(
  question,
  answer
) {
  const response = await axios.post(
    `${API_BASE}/evaluate`,
    {
      question,
      answer
    }
  );

  return response.data;
}