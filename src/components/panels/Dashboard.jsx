import EvidenceCard from '../EvidenceCard.jsx'

const ROADMAP = [
  {
    phase: 'now', label: 'Now · Phase 1', title: 'Graduate & Land', period: 'Jun – Dec 2026',
    items: ['Complete MSc, pass ENGMart dissertation', 'Land cloud / data role in Scotland', 'Polish all GitHub projects with READMEs', 'Write 2 LinkedIn technical articles'],
  },
  {
    phase: 'next', label: 'Next · Phase 2', title: 'Build Evidence', period: 'Jan – Dec 2027',
    items: ['Launch JobHunter Pro as multi-user SaaS', 'Speak at Glasgow / Edinburgh tech meetup', 'Mentor via ADPList or Code Your Future', 'Contribute to 1–2 open source projects'],
  },
  {
    phase: 'target', label: 'Target · Phase 3', title: 'Apply', period: 'Early 2028',
    items: ['18+ months at credible UK tech employer', '3+ public projects with measured impact', 'UK recommendation letter secured', 'Submit Tech Nation Stage 1 form'],
  },
]

const PHASE_COLORS = {
  now:    { color: 'var(--em)',       bg: 'var(--em-low)',   border: 'rgba(0,232,122,0.2)' },
  next:   { color: 'var(--sapphire)', bg: 'var(--sap-low)',  border: 'rgba(61,127,255,0.2)' },
  target: { color: 'var(--gold)',     bg: 'var(--gold-low)', border: 'rgba(232,168,0,0.2)' },
}

export default function Dashboard({ evidence, stats, onAddEvidence, onViewAll, newestId }) {
  return (
    <div className="panel-enter">
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--ink2), var(--ink3))',
        border: '1px solid var(--wire)', borderRadius: 20,
        padding: '36px 40px', marginBottom: 20, position: 'relative', overflow: 'hidden',
      }}>
        {/* Radial glow top-right */}
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 280, height: 280, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,232,122,0.1), transparent 70%)',
          pointerEvents: 'none',
        }} />
        {/* Bottom line */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,232,122,0.3), transparent)',
        }} />

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          background: 'rgba(0,232,122,0.08)', border: '1px solid rgba(0,232,122,0.15)',
          borderRadius: 99, padding: '4px 12px',
          fontSize: 11, fontFamily: "'DM Mono', monospace", color: 'var(--em)',
          textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--em)', animation: 'blink 2s infinite', display: 'inline-block' }} />
          Global Talent Visa · Digital Technology
        </div>

        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 56, fontWeight: 300, fontStyle: 'italic',
          letterSpacing: '-2.5px', lineHeight: 1.05,
          color: 'var(--snow)', marginBottom: 12,
        }}>
          Building your<br />
          <em style={{ color: 'var(--em)' }}>Exceptional Promise</em>
        </div>

        <div style={{ fontSize: 13, color: 'var(--snow3)', maxWidth: 520, lineHeight: 1.7, marginBottom: 28 }}>
          Every project built, every talk given, every person mentored — this is where it becomes your case.
          Track, document, and generate your Tech Nation endorsement application.
        </div>

        <div style={{ display: 'flex', gap: 32 }}>
          {[
            { val: stats.total,                    label: 'Evidence items',    color: 'var(--em)' },
            { val: `${stats.criteriaMet}/4`,       label: 'Criteria covered',  color: 'var(--sapphire)' },
            { val: stats.daysToTarget.toLocaleString(), label: 'Days to target', color: 'var(--gold)' },
          ].map(({ val, label, color }) => (
            <div key={label}>
              <div style={{ fontSize: 28, fontWeight: 600, fontFamily: "'DM Mono', monospace", lineHeight: 1, color }}>{val}</div>
              <div style={{ fontSize: 11, color: 'var(--snow3)', marginTop: 3 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Evidence Logged', val: stats.total,                    sub: 'achievements',       color: 'var(--em)',       glow: 'rgba(0,232,122,0.4)' },
          { label: 'Criteria Met',    val: stats.criteriaMet,              sub: 'of 4 categories',    color: 'var(--sapphire)', glow: 'rgba(61,127,255,0.4)' },
          { label: 'Projects Built',  val: stats.projects,                 sub: 'deployed products',  color: 'var(--gold)',     glow: 'rgba(232,168,0,0.4)' },
          { label: 'Days to Target',  val: stats.daysToTarget.toLocaleString(), sub: 'until Jan 2028', color: 'var(--violet)',  glow: 'rgba(155,109,255,0.4)' },
        ].map(({ label, val, sub, color, glow }) => (
          <div key={label} style={{
            background: 'var(--ink2)', border: '1px solid var(--wire)',
            borderRadius: 'var(--r)', padding: '18px 20px',
            position: 'relative', overflow: 'hidden',
            transition: 'all 0.2s', cursor: 'default',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--wire2)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--wire)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${glow}, transparent)` }} />
            <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1, color: 'var(--snow4)', marginBottom: 12 }}>{label}</div>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-2px', lineHeight: 1, fontFamily: "'DM Mono', monospace", marginBottom: 4, color }}>{val}</div>
            <div style={{ fontSize: 11, color: 'var(--snow4)' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Roadmap */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
        {ROADMAP.map(card => {
          const c = PHASE_COLORS[card.phase]
          return (
            <div key={card.phase} style={{ background: 'var(--ink2)', border: '1px solid var(--wire)', borderRadius: 'var(--r)', padding: 20 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 99, fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14, border: `1px solid ${c.border}`, color: c.color, background: c.bg }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                {card.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.3px', marginBottom: 2 }}>{card.title}</div>
              <div style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace", marginBottom: 14 }}>{card.period}</div>
              <ul style={{ listStyle: 'none' }}>
                {card.items.map((item, i) => (
                  <li key={i} style={{ fontSize: 12, color: 'var(--snow3)', padding: '5px 0', borderBottom: i < card.items.length - 1 ? '1px solid var(--wire)' : 'none', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ color: 'var(--snow4)', fontSize: 10, flexShrink: 0, marginTop: 2 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Recent evidence */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.3px' }}>Recent Evidence</div>
        <button className="btn btn-ghost btn-sm" onClick={onViewAll}>View all →</button>
      </div>

      {evidence.length === 0 ? (
        <EmptyState message="No evidence yet." onAdd={onAddEvidence} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 13 }}>
          {evidence.slice(0, 4).map((item, i) => (
            <EvidenceCard key={item.id} item={item} onDelete={() => {}} isNew={i === 0 && item.id === newestId} />
          ))}
        </div>
      )}

    </div>
  )
}

function EmptyState({ message, onAdd }) {
  return (
    <div style={{ textAlign: 'center', padding: '72px 20px', color: 'var(--snow4)' }}>
      <div style={{ fontSize: 42, marginBottom: 14, opacity: 0.35 }}>📋</div>
      <div style={{ fontSize: 13, lineHeight: 1.7 }}>
        {message}<br />
        Click <strong style={{ color: 'var(--snow3)' }}>Add Evidence</strong> to begin.
      </div>
    </div>
  )
}
