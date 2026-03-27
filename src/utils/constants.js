// ─────────────────────────────────────────────
// CONSTANTS
// Every label, colour, and config value lives
// here. Change once → updates everywhere.
// ─────────────────────────────────────────────

export const CATEGORIES = {
  project:     { label: 'Project',     css: 'eb-project' },
  technical:   { label: 'Technical',   css: 'eb-technical' },
  community:   { label: 'Community',   css: 'eb-community' },
  recognition: { label: 'Recognition', css: 'eb-recognition' },
  publication: { label: 'Publication', css: 'eb-publication' },
}

// The mandatory criterion sits above the optional ones.
// You MUST satisfy this first — it is the gateway criterion.
export const MANDATORY_CRITERION = {
  id: 'mandatory',
  name: 'Recognised Leader / Potential Leader',
  icon: '⭐',
  color: 'var(--em)',
  desc: "You must show you are recognised (or have the potential to be recognised) as a leader in digital technology. This is the gateway — without it, the optional criteria don't matter.",
  examples: [
    'Senior / impactful role at a product-led tech company',
    'External recognition by credible, "Google-able" third parties',
    'Others in the field know, cite, or reference your work',
    'Salary significantly above market rate for your role and region',
  ],
}

export const CRITERIA = [
  {
    id: 'innovation',
    name: 'Innovation',
    icon: '⚡',
    color: 'var(--em)',
    type: 'optional',
    desc: 'Founder of a product-led digital tech company, or an employee working on a new digital field or concept.',
  },
  {
    id: 'recognition',
    name: 'Recognition Beyond Occupation',
    icon: '🏆',
    color: 'var(--gold)',
    type: 'optional',
    desc: 'Proof of recognition beyond your main job — speaking, mentoring, open source, media features, publications.',
  },
  {
    id: 'contribution',
    name: 'Technical / Commercial Contribution',
    icon: '🔧',
    color: 'var(--sapphire)',
    type: 'optional',
    desc: 'Significant technical, commercial or entrepreneurial contributions as a founder or employee of a product-led digital tech company.',
  },
  {
    id: 'academic',
    name: 'Academic / Research Contribution',
    icon: '📚',
    color: 'var(--violet)',
    type: 'optional',
    desc: 'Exceptional ability through research published or endorsed by an expert in the digital technology field.',
  },
]

// Evidence document count rules per Tech Nation guidance
export const DOC_COUNT = { min: 6, max: 10 }

// Referee tracking
export const REFEREE_STATUSES = [
  { id: 'planned',   label: 'Planned',   color: 'var(--snow4)' },
  { id: 'asked',     label: 'Asked',     color: 'var(--gold)' },
  { id: 'confirmed', label: 'Confirmed', color: 'var(--sapphire)' },
  { id: 'received',  label: 'Received',  color: 'var(--em)' },
]

export const DOC_TYPES = [
  { id: 'personal_statement', label: 'Personal Statement', icon: '📝', hint: 'Core GTV application' },
  { id: 'cv_narrative',       label: 'CV Narrative',       icon: '📄', hint: 'Career profile section' },
  { id: 'evidence_summary',   label: 'Evidence Summary',   icon: '📊', hint: 'For endorser / reviewer' },
  { id: 'impact_statement',   label: 'Impact Statement',   icon: '🎯', hint: 'Technical contributions' },
  { id: 'uk_contribution',    label: 'UK Contribution',    icon: '🇬🇧', hint: 'Society & economy' },
  { id: 'future_plans',       label: 'Future Plans',       icon: '🚀', hint: 'UK digital tech vision' },
]

export const TABS = [
  { id: 'dashboard', label: 'Dashboard',    icon: '⬡' },
  { id: 'evidence',  label: 'Evidence Log', icon: '◈' },
  { id: 'criteria',  label: 'GTV Criteria', icon: '◎' },
  { id: 'referees',  label: 'Referees',     icon: '✉' },
  { id: 'timeline',  label: 'Timeline',     icon: '◷' },
  { id: 'ai',        label: 'AI Documents', icon: '✦' },
]

export const STORAGE_KEY      = 'gtv-evidence-v1'
export const REFEREE_STORAGE_KEY = 'gtv-referees-v1'
export const GTV_TARGET_DATE  = new Date('2028-01-01')
