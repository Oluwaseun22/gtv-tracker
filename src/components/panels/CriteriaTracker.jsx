import { MANDATORY_CRITERION, CRITERIA, DOC_COUNT } from '../../utils/constants.js'

function statusOf(count) {
  if (count >= 2) return 'met'
  if (count === 1) return 'partial'
  return 'empty'
}

function CritCard({ criterion, items, required = 2 }) {
  const count  = items.length
  const status = statusOf(count)

  const borderColor = status === 'met'     ? 'rgba(0,232,122,0.25)'
                    : status === 'partial'  ? 'rgba(232,168,0,0.18)'
                    : 'var(--wire)'

  const statusIcon  = status === 'met' ? '✓' : status === 'partial' ? '~' : ''
  const statusBg    = status === 'met'    ? 'var(--em-low)'
                    : status === 'partial' ? 'var(--gold-low)'
                    : 'var(--ink4)'
  const statusBorder = status === 'met'    ? 'rgba(0,232,122,0.3)'
                     : status === 'partial' ? 'rgba(232,168,0,0.3)'
                     : 'var(--wire)'
  const statusColor  = status === 'met'    ? 'var(--em)'
                     : status === 'partial' ? 'var(--gold)'
                     : 'var(--snow4)'

  return (
    <div style={{
      background: status === 'met'
        ? 'linear-gradient(135deg, rgba(0,232,122,0.05), var(--ink2))'
        : 'var(--ink2)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--r)', padding: '18px 20px',
      display: 'flex', gap: 16, transition: 'all 0.3s',
      animation: status === 'met' ? 'critUnlock 0.6s cubic-bezier(0.16,1,0.3,1)' : 'none',
    }}>
      {/* Status dot */}
      <div style={{
        width: 34, height: 34, borderRadius: 10, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, marginTop: 1, transition: 'all 0.3s',
        border: `2px solid ${statusBorder}`,
        background: statusBg, color: statusColor,
      }}>
        {statusIcon}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.2px', marginBottom: 4, color: criterion.color }}>
          {criterion.icon} {criterion.name}
        </div>
        <div style={{ fontSize: 12, color: 'var(--snow3)', lineHeight: 1.65, marginBottom: items.length ? 10 : 6 }}>
          {criterion.desc}
        </div>

        {criterion.examples && (
          <ul style={{ listStyle: 'none', marginBottom: 10 }}>
            {criterion.examples.map((ex, i) => (
              <li key={i} style={{ fontSize: 11, color: 'var(--snow4)', display: 'flex', gap: 6, marginBottom: 3 }}>
                <span style={{ color: 'var(--snow4)', flexShrink: 0 }}>→</span>{ex}
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
            {items.map(item => (
              <span key={item.id} style={{
                background: 'var(--ink3)', border: '1px solid var(--wire)',
                borderRadius: 5, padding: '3px 8px',
                fontSize: 11, color: 'var(--snow3)',
              }}>
                {item.docNumber ? `#${item.docNumber} · ` : ''}{item.title}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: statusColor }}>
            {count} of {required} needed
          </span>
          <span style={{ fontSize: 11, color: status === 'met' ? 'rgba(0,232,122,0.7)' : 'var(--snow4)', marginLeft: 'auto', fontFamily: "'DM Mono', monospace" }}>
            {status === 'met' ? '✓ Met' : count === 0 ? `Need ${required}` : `Need ${required - count} more`}
          </span>
        </div>
      </div>
    </div>
  )
}

function DocCounter({ docCount }) {
  const pct     = Math.min(100, Math.round((docCount / DOC_COUNT.max) * 100))
  const isReady = docCount >= DOC_COUNT.min
  const isOver  = docCount > DOC_COUNT.max
  const color   = isOver ? 'var(--coral)' : isReady ? 'var(--em)' : 'var(--gold)'
  const barColor= isOver ? 'var(--coral)' : 'var(--em)'

  return (
    <div style={{
      background: 'var(--ink2)', border: `1px solid ${isReady ? 'rgba(0,232,122,0.2)' : 'var(--wire)'}`,
      borderRadius: 'var(--r)', padding: '18px 22px', marginBottom: 22,
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.2px' }}>Evidence Documents</span>
          <span style={{ fontSize: 12, color: 'var(--snow3)', marginLeft: 8 }}>Tech Nation requires {DOC_COUNT.min}–{DOC_COUNT.max}</span>
        </div>
        <span style={{ fontSize: 28, fontWeight: 700, fontFamily: "'DM Mono', monospace", letterSpacing: '-1px', color }}>
          {docCount}<span style={{ fontSize: 14, color: 'var(--snow4)', fontWeight: 400 }}>/{DOC_COUNT.max}</span>
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 6, background: 'var(--ink4)', borderRadius: 99, overflow: 'hidden', marginBottom: 8 }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: barColor,
          borderRadius: 99,
          transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)',
          boxShadow: isReady ? `0 0 8px ${barColor}` : 'none',
        }} />
      </div>

      {/* Zone labels */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: "'DM Mono', monospace", color: 'var(--snow4)', letterSpacing: 0.5 }}>
        <span style={{ color: 'var(--snow4)' }}>0</span>
        <span style={{ color: isReady ? 'var(--em)' : 'var(--snow4)' }}>
          {DOC_COUNT.min} min ✓
        </span>
        <span style={{ color: isOver ? 'var(--coral)' : 'var(--snow4)' }}>
          {DOC_COUNT.max} max
        </span>
      </div>

      {isOver && (
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--coral)', background: 'rgba(255,92,92,0.06)', border: '1px solid rgba(255,92,92,0.15)', borderRadius: 6, padding: '8px 12px' }}>
          You're over the maximum. Tech Nation may only consider the first {DOC_COUNT.max} documents. Review and remove your weakest items.
        </div>
      )}
      {!isReady && docCount > 0 && (
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--gold)', background: 'rgba(232,168,0,0.06)', border: '1px solid rgba(232,168,0,0.15)', borderRadius: 6, padding: '8px 12px' }}>
          You need at least {DOC_COUNT.min - docCount} more document{DOC_COUNT.min - docCount !== 1 ? 's' : ''} to meet the minimum.
        </div>
      )}
      {isReady && !isOver && (
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--em)', background: 'rgba(0,232,122,0.05)', border: '1px solid rgba(0,232,122,0.15)', borderRadius: 6, padding: '8px 12px' }}>
          ✓ You're in the valid range. Quality matters more than quantity from here.
        </div>
      )}
    </div>
  )
}

export default function CriteriaTracker({ evidence }) {
  const mandatoryItems = evidence.filter(e => e.crit === 'mandatory')
  const mandatoryMet   = mandatoryItems.length >= 1

  return (
    <div className="panel-enter">
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 4 }}>
          GTV Criteria
        </div>
        <div style={{ fontSize: 12, color: 'var(--snow3)' }}>
          1 mandatory + at least 2 of 4 optional · {DOC_COUNT.min}–{DOC_COUNT.max} evidence documents
        </div>
      </div>

      {/* Document counter */}
      <DocCounter docCount={evidence.length} />

      {/* Mandatory criterion */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ height: 1, flex: 1, background: 'var(--wire)' }} />
          <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: 'var(--em)', textTransform: 'uppercase', letterSpacing: 1 }}>
            Mandatory — must satisfy this first
          </span>
          <div style={{ height: 1, flex: 1, background: 'var(--wire)' }} />
        </div>
        <CritCard
          criterion={MANDATORY_CRITERION}
          items={mandatoryItems}
          required={1}
        />
      </div>

      {/* Optional criteria */}
      <div style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ height: 1, flex: 1, background: 'var(--wire)' }} />
          <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: 'var(--snow4)', textTransform: 'uppercase', letterSpacing: 1 }}>
            Optional — satisfy at least 2 of these 4
          </span>
          <div style={{ height: 1, flex: 1, background: 'var(--wire)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {CRITERIA.map(c => (
            <CritCard
              key={c.id}
              criterion={c}
              items={evidence.filter(e => e.crit === c.id)}
              required={2}
            />
          ))}
        </div>
      </div>

      {/* Summary bar */}
      <div style={{
        marginTop: 24, background: 'var(--ink2)', border: '1px solid var(--wire)',
        borderRadius: 'var(--r)', padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: 24,
      }}>
        {[
          { label: 'Mandatory', value: mandatoryMet ? '✓ Met' : 'Not yet', color: mandatoryMet ? 'var(--em)' : 'var(--coral)' },
          { label: 'Optional criteria', value: `${[...new Set(evidence.filter(e => e.crit !== 'mandatory').map(e => e.crit))].length}/4 covered`, color: 'var(--snow)' },
          { label: 'Documents', value: `${evidence.length}/${DOC_COUNT.max}`, color: evidence.length >= DOC_COUNT.min ? 'var(--em)' : 'var(--gold)' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace", marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.8 }}>{label}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
