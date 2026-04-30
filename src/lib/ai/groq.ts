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

export interface AIApi {
  apiKey: string;
  model: keyof typeof MODELS;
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

export async function generateCoverLetter(
  { apiKey, model }: AIApi,
  data: {
    fullName: string;
    email: string;
    summary: string;
    experience: Array<{ title: string; company: string; description: string }>;
    skills: string[];
  },
  jobDescription: string,
  tone?: "formal" | "enthusiastic" | "concise"
): Promise<string> {
  const prompt = `Write a cover letter for the following resume applying to the job described.

Candidate: ${data.fullName}
Email: ${data.email}

Resume Summary: ${data.summary}

Relevant Experience:
${data.experience.map((e) => `  - ${e.title} at ${e.company}: ${e.description}`).join("\n")}

Key Skills: ${data.skills.join(", ")}

Job Description:
${jobDescription}

Tone: ${tone || "formal"}

Write a compelling cover letter. Include:
- An opening paragraph that grabs attention
- Specific examples from their experience that match the job requirements
- A closing paragraph with a call to action

Do not use placeholder text like [Company Name] or [Hiring Manager] — make it feel personalized based on the job description provided. Format it as plain text with proper paragraphs. Return ONLY the cover letter text.`;

  return callGroq({
    apiKey,
    model,
    systemPrompt: "You are a professional cover letter writer. Write compelling, tailored cover letters that highlight the candidate's most relevant experience for the specific role.",
    userPrompt: prompt,
  });
}

export async function matchJobDescription(
  { apiKey, model }: AIApi,
  data: {
    fullName: string;
    summary: string;
    experience: Array<{ title: string; company: string; description: string }>;
    skills: string[];
  },
  jobDescription: string
): Promise<{
  matchScore: number;
  matchedExperience: Array<{ index: number; relevance: string; strength: string }>;
  missingFromResume: string[];
  suggestions: string[];
  transferableSkills: string[];
}> {
  const prompt = `Compare this resume against the job description and provide a detailed matching analysis.

Resume:
- Name: ${data.fullName}
- Summary: ${data.summary}
- Experience: ${data.experience.map((e, i) => `${i + 1}. ${e.title} at ${e.company}: ${e.description}`).join("\n")}
- Skills: ${data.skills.join(", ")}

Job Description:
${jobDescription}

Return ONLY valid JSON with this structure:
{
  "matchScore": <number 0-100 representing how well the resume fits the job>,
  "matchedExperience": [
    { "index": <0-based index of experience entry>, "relevance": "why this role is relevant to the job", "strength": "how strong of a match (Strong/Moderate/Weak)" }
  ],
  "missingFromResume": ["skill or requirement mentioned in job description but not evident in resume"],
  "suggestions": ["specific suggestion to better align resume with job (e.g., reword X bullet to emphasize Y skill)"],
  "transferableSkills": ["skill from resume that could apply to the job even if not explicitly mentioned"]
}`;

  const result = await callGroq({
    apiKey,
    model,
    systemPrompt: "You are a career counselor and job application expert. Analyze how well a resume fits a specific job description and provide actionable suggestions for improvement.",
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

export async function checkResumeHealth(
  { apiKey, model }: AIApi,
  data: {
    fullName: string;
    summary: string;
    experience: Array<{ title: string; company: string; description: string }>;
    education: Array<{ degree: string; field: string; institution: string }>;
    skills: string[];
    projects: Array<{ name: string; description: string }>;
    certifications: Array<{ name: string; issuer: string }>;
  }
): Promise<{
  score: number;
  sectionCompleteness: Array<{ section: string; status: "missing" | "basic" | "strong"; advice: string }>;
  actionVerbAnalysis: Array<{ bullet: string; hasWeakVerb: boolean; suggestion: string }>;
  quantificationAnalysis: Array<{ bullet: string; hasQuantification: boolean; suggestion: string }>;
  overallAdvice: string[];
}> {
  const prompt = `Analyze this resume for overall health and quality without a specific job description.

Resume:
- Name: ${data.fullName}
- Summary: ${data.summary || "(empty)"}
- Experience: ${data.experience.length > 0 ? data.experience.map((e) => `${e.title} at ${e.company}: ${e.description}`).join("\n") : "(none)"}
- Education: ${data.education.length > 0 ? data.education.map((e) => `${e.degree} in ${e.field} from ${e.institution}`).join("\n") : "(none)"}
- Skills: ${data.skills.length > 0 ? data.skills.join(", ") : "(none)"}
- Projects: ${data.projects.length > 0 ? data.projects.map((p) => `${p.name}: ${p.description}`).join("\n") : "(none)"}
- Certifications: ${data.certifications.length > 0 ? data.certifications.map((c) => `${c.name} (${c.issuer})`).join("\n") : "(none)"}

Return ONLY valid JSON with this structure:
{
  "score": <number 0-100 overall resume quality>,
  "sectionCompleteness": [
    { "section": "Profile/Contact", "status": "missing|basic|strong", "advice": "what to add or improve" },
    { "section": "Summary", "status": "missing|basic|strong", "advice": "..." },
    { "section": "Experience", "status": "missing|basic|strong", "advice": "..." },
    { "section": "Education", "status": "missing|basic|strong", "advice": "..." },
    { "section": "Skills", "status": "missing|basic|strong", "advice": "..." },
    { "section": "Projects", "status": "missing|basic|strong", "advice": "..." },
    { "section": "Certifications", "status": "missing|basic|strong", "advice": "..." }
  ],
  "actionVerbAnalysis": [
    { "bullet": "first 100 chars of bullet...", "hasWeakVerb": true|false, "suggestion": "rewrite with stronger verb" }
  ],
  "quantificationAnalysis": [
    { "bullet": "first 100 chars of bullet...", "hasQuantification": true|false, "suggestion": "add a number or metric if possible" }
  ],
  "overallAdvice": ["top 3-5 prioritized improvements", "..."]
}

Be critical but constructive. Focus on: section completeness, action verbs (no "Responsible for", "Worked on", "Helped with"), quantification of achievements, length appropriateness, and general resume best practices.`;

  const result = await callGroq({
    apiKey,
    model,
    systemPrompt: "You are an expert resume reviewer providing constructive feedback. You return only valid JSON with detailed analysis.",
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

export { MODELS, callGroq };
