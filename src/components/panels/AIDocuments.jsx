import { useState } from 'react'
import { DOC_TYPES } from '../../utils/constants.js'
import { buildPrompt } from '../../utils/prompts.js'

export default function AIDocuments({ evidence }) {
  const [activeDoc, setActiveDoc] = useState('personal_statement')
  const [extraCtx, setExtraCtx]   = useState('')
  const [output, setOutput]       = useState('')
  const [status, setStatus]       = useState('idle') // idle | loading | done | error
  const [errorMsg, setErrorMsg]   = useState('')

  const wordCount = output
    ? output.trim().split(/\s+/).filter(Boolean).length
    : 0

  async function generate() {
    if (!evidence.length) {
      setStatus('error')
      setErrorMsg('Add some evidence first — the AI uses your logged items to generate each document.')
      return
    }

    setStatus('loading')
    setOutput('')
    setErrorMsg('')

    try {
      const prompt = buildPrompt(activeDoc, evidence, extraCtx)
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1500,
          // System prompt separates persona context from the actual request
          system: 'You are a specialist UK immigration application writer with deep knowledge of the Global Talent Visa Digital Technology route. You write in the voice of the applicant — first person, confident, specific, human. You never use AI clichés.',
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error?.message || `API error ${res.status}`)
      }

      const data = await res.json()
      const text = (data.content || []).map(b => b.text || '').join('')
      setOutput(text)
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Generation failed. Please try again.')
    }
  }

  function copyOutput() {
    navigator.clipboard.writeText(output).catch(() => {})
  }

  const activeDocMeta = DOC_TYPES.find(d => d.id === activeDoc)

  return (
    <div className="panel-enter">
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 4 }}>
          AI Documents
        </div>
        <div style={{ fontSize: 12, color: 'var(--snow3)' }}>Generates application content from your logged evidence</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '272px 1fr', gap: 18 }}>

        {/* Left controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Doc type selector */}
          <div style={{ background: 'var(--ink2)', border: '1px solid var(--wire)', borderRadius: 'var(--r)', padding: 18 }}>
            <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1, color: 'var(--snow4)', marginBottom: 12 }}>
              Document Type
            </div>
            {DOC_TYPES.map(doc => {
              const isActive = activeDoc === doc.id
              return (
                <button
                  key={doc.id}
                  onClick={() => setActiveDoc(doc.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                    padding: '9px 10px', borderRadius: 'var(--rs)',
                    background: isActive ? 'linear-gradient(135deg, rgba(0,232,122,0.09), rgba(0,232,122,0.02))' : 'transparent',
                    border: `1px solid ${isActive ? 'rgba(0,232,122,0.18)' : 'transparent'}`,
                    cursor: 'pointer', transition: 'all 0.14s', textAlign: 'left',
                    color: isActive ? 'var(--em)' : 'var(--snow3)', marginBottom: 3,
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'var(--ink3)'; e.currentTarget.style.borderColor = 'var(--wire)'; } }}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; } }}
                >
                  <div style={{ width: 30, height: 30, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, background: isActive ? 'var(--em-low)' : 'var(--ink3)', border: `1px solid ${isActive ? 'rgba(0,232,122,0.18)' : 'var(--wire)'}`, flexShrink: 0 }}>
                    {doc.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, display: 'block', lineHeight: 1.2 }}>{doc.label}</span>
                    <span style={{ fontSize: 10, color: isActive ? 'rgba(0,232,122,0.5)' : 'var(--snow4)', display: 'block', marginTop: 1, fontFamily: "'DM Mono', monospace" }}>{doc.hint}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Context + generate */}
          <div style={{ background: 'var(--ink2)', border: '1px solid var(--wire)', borderRadius: 'var(--r)', padding: 18 }}>
            <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1, color: 'var(--snow4)', marginBottom: 6 }}>
              Extra Context
            </div>
            <label style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 0.9, color: 'var(--snow4)', display: 'block', marginBottom: 5 }}>
              Additional details (optional)
            </label>
            <textarea
              value={extraCtx}
              onChange={e => setExtraCtx(e.target.value)}
              placeholder="Current job title, specific achievements, target companies…"
              rows={4}
              style={{ width: '100%', background: 'var(--ink3)', border: '1px solid var(--wire)', borderRadius: 'var(--rs)', padding: '9px 12px', color: 'var(--snow)', fontFamily: "'DM Sans', sans-serif", fontSize: 12, outline: 'none', resize: 'vertical', minHeight: 76, transition: 'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,232,122,0.3)'}
              onBlur={e => e.target.style.borderColor = 'var(--wire)'}
            />
            <button
              className="btn btn-ai"
              onClick={generate}
              disabled={status === 'loading'}
              style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}
            >
              {status === 'loading' ? '✦ Generating…' : '✦ Generate Document'}
            </button>
          </div>
        </div>

        {/* Output panel */}
        <div style={{ background: 'var(--ink2)', border: '1px solid var(--wire)', borderRadius: 'var(--r)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {/* Output header */}
          <div style={{
            padding: '16px 22px', borderBottom: '1px solid var(--wire)',
            background: 'linear-gradient(135deg, rgba(107,33,214,0.1), rgba(0,232,122,0.04))',
            display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(107,33,214,0.15)', border: '1px solid rgba(107,33,214,0.25)', borderRadius: 99, padding: '3px 12px', fontSize: 10, fontFamily: "'DM Mono', monospace", color: '#c4b5fd', whiteSpace: 'nowrap' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#c4b5fd', animation: 'blink 2s infinite', display: 'inline-block' }} />
              Claude AI
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--snow)' }}>{activeDocMeta?.label}</div>
              <div style={{ fontSize: 11, color: 'var(--snow4)' }}>Select a type and click Generate</div>
            </div>
          </div>

          {/* Document paper */}
          <div style={{ padding: 22, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{
              background: 'var(--ink)', border: '1px solid var(--wire)',
              borderRadius: 10, padding: '28px 32px',
              flex: 1, minHeight: 300, maxHeight: 420, overflowY: 'auto',
              position: 'relative', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
            }}>
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, rgba(0,232,122,0.2), transparent)', borderRadius: '10px 10px 0 0' }} />

              {status === 'idle' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 260, gap: 12, color: 'var(--snow4)', textAlign: 'center' }}>
                  <div style={{ fontSize: 36, opacity: 0.25, animation: 'float 3s ease-in-out infinite' }}>✦</div>
                  <p style={{ fontSize: 13, lineHeight: 1.6 }}>Add evidence, then generate your document.</p>
                  <span style={{ fontSize: 11, display: 'block', marginTop: 4, color: 'var(--snow4)' }}>The AI uses your logged items to craft each section.</span>
                </div>
              )}

              {status === 'loading' && (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', justifyContent: 'center', minHeight: 260 }}>
                  {[0, 0.15, 0.3].map((delay, i) => (
                    <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--em)', display: 'inline-block', animation: `bounce 0.9s ${delay}s infinite ease-in-out` }} />
                  ))}
                </div>
              )}

              {status === 'done' && (
                <div style={{ fontSize: 13.5, lineHeight: 1.82, color: 'var(--snow2)', whiteSpace: 'pre-wrap', fontFamily: "'DM Sans', sans-serif" }}>
                  {output}
                </div>
              )}

              {status === 'error' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 260, gap: 12, textAlign: 'center' }}>
                  <div style={{ fontSize: 32, opacity: 0.5 }}>⚠️</div>
                  <p style={{ fontSize: 13, color: 'var(--coral)', lineHeight: 1.6 }}>{errorMsg}</p>
                  <button className="btn btn-ghost btn-sm" onClick={() => setStatus('idle')}>Dismiss</button>
                </div>
              )}
            </div>

            {/* Footer: word count + actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, flexShrink: 0 }}>
              <span style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace", flex: 1 }}>
                {status === 'done' ? `${activeDocMeta?.label} · generated` : ''}
              </span>
              {status === 'done' && (
                <>
                  <span style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace" }}>
                    {wordCount} words
                  </span>
                  <button className="btn btn-ghost btn-sm" onClick={generate}>↺ Regenerate</button>
                  <button className="btn btn-ghost btn-sm" onClick={copyOutput}>Copy ↗</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
