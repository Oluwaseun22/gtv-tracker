export default function Timeline({ evidence }) {
  const sorted = [...evidence].sort((a, b) => (a.date || '').localeCompare(b.date || ''))

  return (
    <div className="panel-enter">
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 4 }}>
          Journey Timeline
        </div>
        <div style={{ fontSize: 12, color: 'var(--snow3)' }}>Your GTV evidence in chronological order</div>
      </div>

      {sorted.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 20px', color: 'var(--snow4)' }}>
          <div style={{ fontSize: 42, marginBottom: 14, opacity: 0.35 }}>🗓️</div>
          <div style={{ fontSize: 13 }}>Log evidence to build your timeline.</div>
        </div>
      ) : (
        <div style={{ position: 'relative', paddingLeft: 34 }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 10, top: 18, bottom: 0, width: 1,
            background: 'linear-gradient(to bottom, var(--em), rgba(0,232,122,0.1), transparent)',
          }} />

          {sorted.map(item => (
            <div key={item.id} style={{ position: 'relative', marginBottom: 22 }}>
              {/* Dot */}
              <div style={{
                position: 'absolute', left: -28, top: 8,
                width: 11, height: 11, borderRadius: '50%',
                background: 'var(--ink)', border: '2px solid var(--em)',
                boxShadow: '0 0 8px rgba(0,232,122,0.5), 0 0 20px rgba(0,232,122,0.2)',
              }} />

              <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: 'var(--snow4)', marginBottom: 5, letterSpacing: 0.5 }}>
                {item.date || 'Undated'}
              </div>
              <div style={{
                background: 'var(--ink2)', border: '1px solid var(--wire)',
                borderRadius: 'var(--rs)', padding: '14px 16px',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: item.desc ? 4 : 0 }}>{item.title}</div>
                {item.desc && <div style={{ fontSize: 12, color: 'var(--snow3)', lineHeight: 1.55 }}>{item.desc}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
