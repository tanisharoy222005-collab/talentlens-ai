import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function runQuestionChain(data) {
  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      messages: [
        {
          role: "user",
          content: `
Generate exactly 10 interview questions.

Candidate Analysis:
${JSON.stringify(data)}

Return ONLY valid JSON.

{
  "questions": [
    {
      "category": "Technical",
      "question": "..."
    }
  ]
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