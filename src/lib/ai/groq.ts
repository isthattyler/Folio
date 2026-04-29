const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const MODELS = {
  mixtral: "mixtral-8x7b-32768",
  llama: "llama3-8b-8192",
} as const;

interface CallGroqParams {
  apiKey: string;
  model?: keyof typeof MODELS;
  systemPrompt: string;
  userPrompt: string;
}

async function callGroq({ apiKey, model = "mixtral", systemPrompt, userPrompt }: CallGroqParams): Promise<string> {
  const res = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODELS[model],
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Groq API error: ${error}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

interface AIApi {
  apiKey: string;
  model?: keyof typeof MODELS;
}

export async function enhanceBulletPoints({ apiKey, model }: AIApi, text: string): Promise<string> {
  return callGroq({
    apiKey,
    model,
    systemPrompt:
      "You are a professional resume writer. Improve the following job description bullet points. Make them more impactful using action verbs and quantifiable results. Return only the improved bullet points, one per line.",
    userPrompt: text,
  });
}

export async function generateSummary(
  { apiKey, model }: AIApi,
  data: { fullName: string; experience: string[]; skills: string[] }
): Promise<string> {
  const prompt = `Generate a professional summary for ${data.fullName}.
Experience: ${data.experience.join(", ")}
Skills: ${data.skills.join(", ")}
Write 2-3 concise sentences.`;
  return callGroq({
    apiKey,
    model,
    systemPrompt: "You are a professional resume writer.",
    userPrompt: prompt,
  });
}

export async function suggestSkills({ apiKey, model }: AIApi, jobTitle: string): Promise<string[]> {
  const result = await callGroq({
    apiKey,
    model,
    systemPrompt:
      "You are a career expert. List the top 10 most relevant skills for the given job title. Return only the skills as a comma-separated list.",
    userPrompt: jobTitle,
  });
  return result
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function structureResumeText({ apiKey, model }: AIApi, rawText: string): Promise<string> {
  const result = await callGroq({
    apiKey,
    model,
    systemPrompt: `You are a resume parser. Extract structured information from the following resume text and return ONLY valid JSON matching this schema:
{
  "profile": { "fullName": "", "email": "", "phone": "", "location": "", "website": "", "linkedin": "", "github": "" },
  "summary": "",
  "experience": [{ "company": "", "title": "", "location": "", "startDate": "", "endDate": "", "current": false, "description": "" }],
  "education": [{ "institution": "", "degree": "", "field": "", "startDate": "", "endDate": "", "current": false }],
  "skills": { "categories": [{ "name": "", "items": [""] }] },
  "projects": [{ "name": "", "description": "", "technologies": [""] }],
  "certifications": [{ "name": "", "issuer": "", "date": "" }]
}
Fill in as many fields as you can from the text. Return ONLY the JSON object, no other text.`,
    userPrompt: rawText,
  });

  const jsonMatch = result.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      JSON.parse(jsonMatch[0]);
      return jsonMatch[0];
    } catch {
      throw new Error("AI returned invalid JSON structure");
    }
  }
  throw new Error("Could not parse AI response as JSON");
}

export { MODELS };
