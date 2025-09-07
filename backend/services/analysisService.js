const pdfParse = require('pdf-parse');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

async function extractTextFromPDF(fileBuffer) {
  const data = await pdfParse(fileBuffer);
  return data.text;
}

async function analyzeResume(resumeText) {
  const prompt = `
  You are an expert technical recruiter and career coach.
  Analyze the following resume text and return only JSON (no extra text).
  JSON should follow this schema:

  {
    "name": "string|null",
    "email": "string|null",
    "phone": "string|null",
    "linkedin_url": "string|null",
    "portfolio_url": "string|null",
    "summary": "string|null",
    "work_experience": [{ "role": "string", "company": "string", "duration": "string", "description": ["string"] }],
    "education": [{ "degree": "string", "institution": "string", "graduation_year": "string" }],
    "technical_skills": ["string"],
    "soft_skills": ["string"],
    "projects": [{ "title": "string", "description": "string" }],
    "certifications": ["string"],
    "resume_rating": "number",
    "improvement_areas": "string",
    "upskill_suggestions": ["string"]
  }

  Resume Text:
  """${resumeText}"""
  `;

  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  return JSON.parse(text);
}

module.exports = { extractTextFromPDF, analyzeResume };
