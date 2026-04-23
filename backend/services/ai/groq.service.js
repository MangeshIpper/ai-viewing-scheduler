import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const parseViewingRequest = async (input) => {
  const prompt = `
Extract structured scheduling data.

Input: "${input}"

Return ONLY JSON:
{
  "count": number,
  "dateRange": "this_week | next_week",
  "timePreference": "morning | afternoon | evening"
}
`;

  const res = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
  });

  try {
    return JSON.parse(res.choices[0].message.content);
  } catch {
    throw new Error("AI parsing failed");
  }
};

export const generateEmail = async (details) => {
  const prompt = `
Write a short professional property viewing email.

Details:
${JSON.stringify(details)}
`;

  const res = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [{ role: "user", content: prompt }],
  });

  return res.choices[0].message.content;
};