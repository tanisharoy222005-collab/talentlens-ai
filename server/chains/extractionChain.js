import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";

console.log(
  "Groq Key Loaded:",
  !!process.env.GROQ_API_KEY
);

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function runExtractionChain(
  jd,
  cv
) {
  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      messages: [
        {
          role: "user",
          content: `
You are an ATS and recruitment expert.

JOB DESCRIPTION:
${jd}

CANDIDATE RESUME:
${cv}

Extract information carefully.

Return ONLY valid JSON.

{
  "skills": [
    "skills found ONLY in the candidate resume"
  ],

  "requirements": [
    "requirements found ONLY in the job description"
  ],

  "gaps": [
    "requirements missing from candidate resume"
  ],

  "matchScore": 0
}

Rules:

1. skills = candidate resume skills only
2. requirements = job description requirements only
3. gaps = requirements not found in resume
4. matchScore must be between 0 and 100
5. Do not copy JD skills into candidate skills
6. Extract at least 10 skills if available
7. Focus on actual technical, business and soft skills
8. Return valid JSON only
9. No explanation outside JSON
10. Match score should realistically reflect suitability for the role
`
        }
      ]
    });

  const text =
    completion.choices[0].message.content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

  console.log(
    "EXTRACTION RESPONSE:"
  );
  console.log(text);

  return JSON.parse(text);
}