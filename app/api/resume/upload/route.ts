import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import { getSession } from '@/lib/auth';

interface ResumeProfile {
  skills: string[];
  techStack: string[];
  experience: string;
  totalYears: number;
  jobTitles: string[];
  companies: string[];
  education: string;
  summary: string;
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || !session.user || session.user.id === 'admin-id') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json({ error: 'Only PDF files are supported.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    // Extract raw text via unpdf (server-safe pdfjs wrapper, no worker needed)
    let resumeText = '';
    try {
      const { extractText } = await import('unpdf');
      const { text } = await extractText(uint8Array);
      const raw = Array.isArray(text) ? text.join(' ') : String(text);
      resumeText = raw.replace(/\s{2,}/g, ' ').trim();
    } catch (extractErr) {
      console.error('PDF extraction failed:', extractErr);
      return NextResponse.json(
        { error: 'Could not read this PDF. Re-export it from Word or Google Docs and try again.' },
        { status: 400 }
      );
    }

    if (!resumeText || resumeText.length < 30) {
      return NextResponse.json(
        { error: 'No readable text found. Make sure it is a text-based PDF, not a scanned image.' },
        { status: 400 }
      );
    }

    // ── Deep LLM extraction ────────────────────────────────────────────────
    const zAiKey = process.env.Z_AI_API_KEY;
    if (!zAiKey) {
      return NextResponse.json({ error: 'Z_AI_API_KEY not configured.' }, { status: 500 });
    }

    const SYSTEM = `You are an expert resume intelligence extractor for a job-hunt AI.
Given a resume, extract ALL of the following and return ONLY valid JSON (no markdown fences, no extra text):

{
  "skills": [],          // top 12 specific technical skills (e.g. "React", "PostgreSQL", "Docker")
  "techStack": [],       // primary concise stack (e.g. "React + Node.js + MongoDB")  — max 5 items
  "experience": "",      // overall experience label (e.g. "2 years", "Fresher", "4+ years")
  "totalYears": 0,       // numeric years of experience (0 if fresher)
  "jobTitles": [],       // all job titles held (e.g. ["SDE-1", "Full Stack Intern"])
  "companies": [],       // company names worked at or interned at
  "education": "",       // highest qualification + institute (e.g. "B.Tech CSE, VIT Vellore 2024")
  "summary": ""          // 2-sentence punchy summary of this candidate as if pitching them to a startup CTO
}`;

    let profile: ResumeProfile = {
      skills: [], techStack: [], experience: '', totalYears: 0,
      jobTitles: [], companies: [], education: '', summary: '',
    };

    try {
      const resp = await fetch('https://api.z.ai/api/anthropic/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': zAiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'glm-5',
          max_tokens: 800,
          temperature: 0,
          system: SYSTEM,
          messages: [{
            role: 'user',
            content: `RESUME:\n${resumeText.substring(0, 6000)}`
          }],
        }),
      });

      const rawResp = await resp.text();
      console.log('LLM resume extraction response:', rawResp.substring(0, 500));

      const parsed = JSON.parse(rawResp);
      const txt: string = parsed.content?.[0]?.text ?? '';

      // Find the JSON block robustly
      const s = txt.indexOf('{');
      const e = txt.lastIndexOf('}');
      if (s >= 0 && e > s) {
        const extracted = JSON.parse(txt.substring(s, e + 1));
        profile = {
          skills:     Array.isArray(extracted.skills)    ? extracted.skills    : [],
          techStack:  Array.isArray(extracted.techStack) ? extracted.techStack : [],
          experience: extracted.experience  || '',
          totalYears: Number(extracted.totalYears) || 0,
          jobTitles:  Array.isArray(extracted.jobTitles) ? extracted.jobTitles : [],
          companies:  Array.isArray(extracted.companies) ? extracted.companies : [],
          education:  extracted.education   || '',
          summary:    extracted.summary     || '',
        };
      }
    } catch (aiErr) {
      console.error('LLM extraction error:', aiErr);
      // Don't fail the whole upload — just store raw text without AI profile
    }

    // ── Persist everything to DB ────────────────────────────────────────────
    await connectToDatabase();
    await User.findByIdAndUpdate(session.user.id, {
      resumeText,
      skills:     profile.skills,
      techStack:  profile.techStack,
      experience: profile.experience,
      totalYears: profile.totalYears,
      jobTitles:  profile.jobTitles,
      companies:  profile.companies,
      education:  profile.education,
      summary:    profile.summary,
    });

    return NextResponse.json({
      success: true,
      skills:     profile.skills,
      techStack:  profile.techStack,
      experience: profile.experience,
      totalYears: profile.totalYears,
      jobTitles:  profile.jobTitles,
      companies:  profile.companies,
      education:  profile.education,
      summary:    profile.summary,
    });
  } catch (error) {
    console.error('Resume upload error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
