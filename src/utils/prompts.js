// ─────────────────────────────────────────────
// AI PROMPT BUILDERS
// Pure functions. Take evidence array + doc
// type, return a prompt string. Zero UI code.
// Easy to improve/test independently.
// ─────────────────────────────────────────────

import { CATEGORIES } from './constants.js'

function buildBase(evidence, extra = '') {
  const evList = evidence
    .map(e => {
      const cat = CATEGORIES[e.cat]?.label ?? e.cat
      const impact = e.impact ? `. Impact: ${e.impact}` : ''
      return `- [${cat}] ${e.title} (${e.date || 'undated'}): ${e.desc}${impact}`
    })
    .join('\n')

  const critHit = [...new Set(evidence.map(e => e.crit))].join(', ')

  return `Segun Toriola (handle: ENGTX, GitHub: Oluwaseun22) — Nigerian tech professional based in Scotland.
MSc Information Technology, University of the West of Scotland, graduating June 2026.
HND Mechanical Engineering, Lagos State Polytechnic, Nigeria.

Key products built and deployed:
- JobHunter Pro: automated job-hunting SaaS on AWS EC2. Uses Claude AI for CV tailoring, Reed/JSearch APIs for live job feeds, Gmail SMTP for delivery. Scans every 20 minutes.
- NHS Sponsorship Tracker: fully serverless (Lambda, EventBridge, DynamoDB, S3, SES, CloudFront with OAC). Scans NHS Jobs UK every 6 hours across 28 keywords. Live at GitHub.
- ENGMart: Firebase + AWS cloud retail platform (MSc dissertation). Firebase Auth, Firestore real-time syncing, EmailJS, S3 product images, weight-based delivery fees.

Certifications: AWS Certified Solutions Architect – Associate (SAA-C03), score 780/1000, valid until March 2029.
Stack: Python, AWS (Lambda, EC2, S3, DynamoDB, EventBridge, SES, CloudFront, IAM), Firebase, SQL, Power BI, JavaScript.
Pursuing next: AWS Certified Data Engineer – Associate (DEA-C01), target June 2026.

Logged evidence:
${evList}

GTV criteria covered: ${critHit}
${extra ? `\nExtra context from applicant: ${extra}` : ''}`
}

const PROMPTS = {
  personal_statement: (base) => `${base}

Write a compelling, authentic GTV Exceptional Promise personal statement (480–620 words).

REQUIRED STRUCTURE:
1. Hook intro — state the application clearly and powerfully. What you're applying for and why the UK digital economy specifically needs this person now.
2. Track record — AWS cert with score, flagship projects with specific metrics, cross-disciplinary background (mechanical engineering → cloud/data engineering). Emphasise deployed real products, not toy examples.
3. Key technical contributions — 2–3 specific contributions with measurable real-world impact. Be concrete. Numbers matter.
4. Future UK plans — specific and credible: JobHunter Pro multi-user SaaS, DEA-C01 cert, data engineering for UK public sector, employment tech.
5. UK contribution — connect directly to NHS workforce challenge, UK employment policy (Youth Guarantee), AI adoption in public sector, Scotland's cloud skills shortage.

VOICE: First person, confident, human. Absolutely zero AI clichés — no "passionate about", "leveraging", "synergies", "I am excited to". Write like a senior engineer who knows their worth and doesn't need to oversell. Let the evidence speak.`,

  cv_narrative: (base) => `${base}

Write a 160–200 word career profile for the top of a Tech Nation GTV CV.

Rules:
- First person only
- Flowing prose — NO bullet points whatsoever
- Lead with what makes this profile unusual: mechanical engineering foundations feeding into cloud-native product development
- Reference 2 of the 3 flagship products (pick the strongest two for the context)
- State AWS certification with exact score
- Mechanical engineering background as differentiator — systems thinking, tolerance for complexity, physical-world problem solving translated to software
- Final sentence: forward-looking, specific to UK digital infrastructure contribution
- Tone: precise, senior, quietly confident. Not humble, not boastful.`,

  evidence_summary: (base) => `${base}

Create a structured evidence summary for a Tech Nation reviewer evaluating an Exceptional Promise application.

Format:
- Use each of the 4 GTV criteria as section headings
- Under each heading: list the relevant evidence items with (a) what was built or done, (b) measurable impact where available, (c) one sentence explaining why this qualifies as evidence for that specific criterion
- Be factual, specific, no waffle
- If a criterion has no evidence, state clearly: "No evidence logged for this criterion yet."

Target: 380–460 words. A reviewer should be able to scan this in 90 seconds and know exactly where the case is strong and where it needs work.`,

  impact_statement: (base) => `${base}

Write a technical impact statement (270–360 words) focused entirely on UK-specific real-world impact.

Cover:
- JobHunter Pro: solves the UK job-search personalisation problem at scale. Explain what this means for the 2.5M+ UK job seekers using AI tools — the gap it fills that commercial tools don't.
- NHS Sponsorship Tracker: directly addresses the UK public sector workforce sponsorship information gap. Explain what it means that this tool didn't exist before and now does — who it serves and why that matters.
- ENGMart: potential impact on African and Caribbean grocery store owners in the UK, a genuinely underserved SaaS market with no dominant UK-focused solution.

Use any impact metrics from the logged evidence. Third-person analytical tone is fine. Write this so a technical CTO or a Home Office reviewer would read it and understand the concrete value being created.`,

  uk_contribution: (base) => `${base}

Write the UK society and economy contribution section (210–300 words).

Must connect directly to:
- UK Government Youth Guarantee and active employment policy (JobHunter Pro isn't a side project — it's evidence infrastructure for a policy the UK government has staked its reputation on)
- NHS workforce and international talent sponsorship challenges (the NHS Tracker fills a real public-service information gap)
- AI adoption in UK public sector and SMEs (Segun is building AI-integrated tools, not consuming them)
- Cloud engineering skills shortage in Scotland specifically

Include economic framing wherever possible — cost of unfilled tech roles, value of automation, efficiency savings. Make the case that the UK — and Scotland specifically — is economically better off with this person building here. A reviewer should finish this section thinking: "the UK needs this person here, not somewhere else."`,

  future_plans: (base) => `${base}

Write the future plans section (220–300 words).

Be specific and credible — not aspirational waffle:
- Convert JobHunter Pro into a subscription SaaS serving UK job seekers (target: paying users within 12 months of GTV endorsement)
- Complete AWS Certified Data Engineer – Associate (DEA-C01) by June 2026 graduation
- Build data engineering pipelines for UK public sector clients (NHS Digital, DWP, Scottish local councils)
- Mentor junior developers from underrepresented backgrounds via Code Your Future Glasgow or equivalent structured programme
- Long term: contribute to the UK's national AI and data strategy as a practitioner building real tools, not just advising

The reader — a Tech Nation reviewer — must finish this section believing: this person has a specific, executable plan. They are not applying for the visa to "explore opportunities." They know exactly what they're building and exactly where the UK fits into that plan.`,
}

export function buildPrompt(docType, evidence, extra = '') {
  const base = buildBase(evidence, extra)
  const builder = PROMPTS[docType]
  if (!builder) throw new Error(`Unknown doc type: ${docType}`)
  return builder(base)
}
