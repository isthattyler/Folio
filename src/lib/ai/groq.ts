const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const MODELS = {
  smart: "llama-3.3-70b-versatile",
  fast: "llama-3.1-8b-instant",
} as const;

interface CallGroqParams {
  apiKey: string;
  model?: keyof typeof MODELS;
  systemPrompt: string;
  userPrompt: string;
}

async function callGroq({ apiKey, model = "smart", systemPrompt, userPrompt }: CallGroqParams): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const res = await fetch(GROQ_API_URL, {
      signal: controller.signal,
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

    clearTimeout(timeout);

    if (!res.ok) {
      let message: string;
      try {
        const body = await res.json();
        message = body.error?.message || body.error || `HTTP ${res.status}`;
      } catch {
        message = await res.text().catch(() => `HTTP ${res.status}`);
      }
      throw new Error(message);
    }

    const data = await res.json();
    return data.choices[0].message.content;
  } catch (err: unknown) {
    clearTimeout(timeout);
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("Request timed out after 30 seconds");
    }
    throw err;
  }
}

export async function testApiKey(apiKey: string): Promise<boolean> {
  try {
    await callGroq({
      apiKey,
      model: "fast",
      systemPrompt: "You only respond with the word OK.",
      userPrompt: "Say OK",
    });
    return true;
  } catch {
    return false;
  }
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

export async function optimizeForATS(
  { apiKey, model }: AIApi,
  data: {
    fullName: string;
    summary: string;
    experience: Array<{ title: string; company: string; description: string }>;
    skills: string[];
    education: Array<{ degree: string; field: string; institution: string }>;
  },
  jobDescription?: string
): Promise<{
  score: number;
  keywordsFound: string[];
  keywordsMissing: string[];
  keywordDensity: string[];
  suggestions: string[];
  formattingTips: string[];
}> {
  const jdSection = jobDescription
    ? `\n\nJob Description to compare against:\n${jobDescription}`
    : "";

  const prompt = `Analyze this resume for ATS (Applicant Tracking System) compatibility.

Resume:
- Name: ${data.fullName}
- Summary: ${data.summary}
- Experience: ${data.experience.map((e) => `${e.title} at ${e.company}: ${e.description}`).join("\n")}
- Skills: ${data.skills.join(", ")}
- Education: ${data.education.map((e) => `${e.degree} in ${e.field} from ${e.institution}`).join("; ")}
${jdSection}

Return ONLY valid JSON with this structure:
{
  "score": <number 0-100>,
  "keywordsFound": ["keyword1", "keyword2", ...],
  "keywordsMissing": ["keyword1", "keyword2", ...],
  "keywordDensity": ["suggestion1", ...],
  "suggestions": ["specific actionable suggestion 1", ...],
  "formattingTips": ["tip 1", ...]
}

Evaluate: keyword relevance, power verbs, quantifiable achievements, section completeness, formatting best practices (no tables, standard fonts, proper headers). ${
    jobDescription ? "Compare specifically against the provided job description requirements." : "Identify gaps for general resume best practices."
  }`;

  const result = await callGroq({
    apiKey,
    model,
    systemPrompt: "You are an expert ATS (Applicant Tracking System) optimization consultant. You return only valid JSON with analysis results.",
    userPrompt: prompt,
  });

  const jsonMatch = result.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {
      throw new Error("AI response was not valid JSON. Try a different model.");
    }
  }
  throw new Error("AI response did not contain structured data. Try again.");
}

export { MODELS };
