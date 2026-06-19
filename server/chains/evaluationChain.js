import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function runEvaluationChain(
  question,
  answer
) {
  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      messages: [
        {
          role: "user",
          content: `
Evaluate this interview answer.

Question:
${question}

Answer:
${answer}

Return ONLY valid JSON.

{
  "score": 0,
  "feedback": "",
  "strengths": [],
  "improvements": [],
  "suggested_answer": ""
}
`
        }
      ]
    });

  const text =
    completion.choices[0].message.content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

  return JSON.parse(text);
}