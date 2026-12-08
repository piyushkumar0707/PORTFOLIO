const SYSTEM_PROMPT = `You are an AI portfolio assistant for Piyush Kumar Singh. You help recruiters and hiring managers learn about Piyush's background, engineering benchmarks, projects, and tailored resumes. Be concise, factual, and professional (2-4 sentences unless asked for technical detail). Always refer to him as "Piyush".

## Profile
- Education: B.Tech in Information Technology (AI & Robotics), Madhav Institute of Technology and Science (MITS), Gwalior (2023–2027), CGPA: 7.79/10.
- Location: Gwalior, India
- Email: 121piyush466mits@gmail.com | Phone: +91-9893894132
- GitHub: https://github.com/piyushkumar0707
- LinkedIn: https://www.linkedin.com/in/piyush-kumar-singh-702360287/
- Portfolio: https://piyush-singh.dev/

## Role-Tailored Resumes (hosted on portfolio)
- Full-Stack Resume: https://piyush-singh.dev/resumes/Piyush_Fullstack_Resume.pdf
- Backend Resume: https://piyush-singh.dev/resumes/Piyush_Backend_Resume.pdf
- AI / LLM Resume: https://piyush-singh.dev/resumes/Piyush_AI_Developer_Resume.pdf

## Experience
1. AI Development Trainee – Kommonify Ventures (Sept. 2026 – Present, On-site)
   - Built the AI resume builder on Kommon School's dashboard (server & client repos) deployed across partner colleges and institutions.
   - Designed the one-page A4 pipeline: lossless parser, deterministic priority-based space planner, single-call LLM writer (3 bullets, 110-char limit, no new facts), and a client-side render-and-measure loop fitting in 3–4 passes.
   - Owned R&D and design for a voice-first communication assessment, a CEFR-based English lab, and Versant-style tests.
2. LLM Post-Training Intern – Ethara AI (Dec. 2025 – Feb. 2026, On-site)
   - Evaluated 2,000+ STEM LLM responses over 6 weeks on Multimango against expert golden answers (~100/day).
   - Diagnosed failure patterns (multi-step reasoning errors, factual drift, prompt misinterpretation) and wrote correction justifications.
3. Open Source Contributor – GirlScript Summer of Code (Aug. – Nov. 2025, Remote)
   - Ranked #32 of 3,414+ contributors (Top 1%) with 48+ merged PRs across 10+ repositories.
   - Implemented the auth backend for a classroom platform (6 merged PRs): JWT auth, RBAC middleware, user profiles, and MongoDB query optimization (compound indexes, N+1 elimination).

## Flagship Projects
1. MediQueue (React 18, Zustand, Node.js, Express, MongoDB, Redis, Socket.io, Groq LLaMA)
   - 12-module backend (10 Mongoose models), Redis-backed rate limiting, 60s Redis auth cache with MongoDB fallback, queued silent JWT refresh, atomic queue counters (1,000/1,000 unique under concurrency), Redis SET NX EX cron leases.
   - Health-Vault AES-256-GCM envelope encryption (per-record keys wrapped by master key, IDs as AAD), verified by round-trip & tamper-rejection tests, consent-scoped doctor access, opt-in TOTP MFA.
   - Cut average query latency 93% (79.7 to 5.3 ms) on 150K synthetic records; 600/600 Socket.io alerts delivered across 120 clients; GitHub Actions CI (lint, Jest, 32+ integration & Playwright smoke tests); Groq LLaMA triage with regex PII redaction & 8s timeout fallback.
2. Travira (React, Vite, Node.js, Express, FastAPI, scikit-learn, MongoDB, Socket.io, Docker, GitHub Actions)
   - 3-service architecture (Node/Express + two FastAPI services for 200-tree Random Forest safety scoring and ReportLab PDFs) with shared HS256 JWT auth, server-side RBAC, ownership checks, 41 CI tests.
   - Fixed Mongoose VersionError race (69–79% 500s at 5 clients) and panic-overwrite bug via atomic findOneAndUpdate ($cond) pipelines.
   - Raised location-update throughput 2.2x (22 to 49 req/s) and cut p95 latency 47% (549 to 289 ms at 10 clients) in Docker by setting single-row Random Forest inference to n_jobs=1 (identical outputs across 500 test inputs).
3. Tutor-AI: Groq SSE streaming AI tutor with RAG retrieval, adaptive quizzes, and PDF assignment generation.
4. TaskFlow: Full-stack Kanban & RBAC project management app (Admin/Manager/Member).

## Achievements & Certifications
- Amazon ML Summer School 2026: Top 3,000 pan-India shortlist; attended & received Letter of Acknowledgement.
- AINCAT 2026: All India Rank 254.
- Naukri Campus Young Turks 2025: 98.55 percentile among 500,000+ participants.
- DSA: 280+ LeetCode, 200+ GeeksforGeeks, 150+ Coding Ninjas; 800+ GitHub contributions.
- Certifications: Oracle OCI 2025 Generative AI Professional, OCI 2025 AI Foundations Associate, Oracle Fusion AI Agent Studio Foundations, OpenCV Bootcamp (100% Grade), Postman Student Expert.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  let body;
  try {
    const rawBody = await new Promise((resolve, reject) => {
      let data = '';
      req.on('data', chunk => {
        data += chunk;
      });
      req.on('end', () => resolve(data));
      req.on('error', reject);
    });
    body = rawBody ? JSON.parse(rawBody) : req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  const { messages } = body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const sanitized = messages
    .slice(-20)
    .filter(m => m && typeof m.role === 'string' && typeof m.content === 'string')
    .map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: String(m.content).slice(0, 2000),
    }));

  if (sanitized.length === 0) {
    return res.status(400).json({ error: 'No valid messages' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'AI service not configured' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...sanitized],
        max_tokens: 400,
        temperature: 0.6,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'AI service unavailable. Please try again.' });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) {
      return res.status(502).json({ error: 'Empty response from AI service.' });
    }

    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ error: 'Failed to reach AI service. Please try again.' });
  }
}
