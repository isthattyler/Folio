const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

interface AIConfig {
  apiKey: string;
  model?: string;
}

export function setAIConfig(config: AIConfig) {
  sessionStorage.setItem("openai_api_key", config.apiKey);
  if (config.model) {
    sessionStorage.setItem("openai_model", config.model);
  }
}

export function getAIConfig(): AIConfig | null {
  const apiKey = sessionStorage.getItem("openai_api_key");
  if (!apiKey) return null;
  return {
    apiKey,
    model: sessionStorage.getItem("openai_model") || "gpt-4o-mini",
  };
}

async function callOpenAI(systemPrompt: string, userPrompt: string): Promise<string> {
  const config = getAIConfig();
  if (!config) throw new Error("OpenAI API key not configured");

  const res = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

export async function enhanceBulletPoints(text: string): Promise<string> {
  const result = await callOpenAI(
    "You are a professional resume writer. Improve the following job description bullet points. Make them more impactful using action verbs and quantifiable results. Return only the improved bullet points, one per line.",
    text
  );
  return result;
}

export async function generateSummary(data: {
  fullName: string;
  experience: string[];
  skills: string[];
}): Promise<string> {
  const prompt = `Generate a professional summary for ${data.fullName}.
Experience: ${data.experience.join(", ")}
Skills: ${data.skills.join(", ")}

Write 2-3 concise sentences.`;
  return callOpenAI("You are a professional resume writer.", prompt);
}

export async function suggestSkills(jobTitle: string): Promise<string[]> {
  const result = await callOpenAI(
    "You are a career expert. List the top 10 most relevant skills for the given job title. Return only the skills as a comma-separated list.",
    jobTitle
  );
  return result.split(",").map((s) => s.trim()).filter(Boolean);
}

export async function structureResumeText(rawText: string): Promise<string> {
  const result = await callOpenAI(
    `You are a resume parser. Extract structured information from the following resume text and return ONLY valid JSON matching this schema:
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
    rawText
  );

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
