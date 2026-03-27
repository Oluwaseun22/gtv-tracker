import { useState, useEffect, useRef } from 'react'
import { DOC_COUNT } from '../utils/constants.js'

const BLANK = {
  title: '', cat: 'project', date: '',
  desc: '', impact: '', crit: 'mandatory',
  docNumber: '', link: '',
}

export default function Modal({ isOpen, onClose, onSave, currentDocCount }) {
  const [form, setForm]           = useState(BLANK)
  const [titleError, setTitleError] = useState(false)
  const titleRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setForm(f => ({ ...f, date: new Date().toISOString().slice(0, 7) }))
      setTimeout(() => titleRef.current?.focus(), 200)
    } else {
      setForm(BLANK)
      setTitleError(false)
    }
  }, [isOpen])

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    if (field === 'title' && value.trim()) setTitleError(false)
  }

  function handleSave() {
    if (!form.title.trim()) {
      setTitleError(true)
      titleRef.current?.focus()
      return
    }
    onSave({
      ...form,
      title:  form.title.trim(),
      desc:   form.desc.trim(),
      impact: form.impact.trim(),
      link:   form.link.trim(),
    })
    onClose()
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  if (!isOpen) return null

  const docWarning = currentDocCount >= DOC_COUNT.max

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'fadeIn 0.18s ease',
      }}
    >
      <div style={{
        background: 'var(--ink2)', border: '1px solid var(--wire2)',
        borderRadius: 20, padding: 28, width: '100%', maxWidth: 560,
        maxHeight: '88vh', overflowY: 'auto',
        boxShadow: '0 48px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,232,122,0.06)',
        animation: 'slideUp 0.25s cubic-bezier(0.16,1,0.3,1)',
      }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-0.8px', color: 'var(--snow)' }}>
            Log Evidence
          </div>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--ink3)', border: '1px solid var(--wire)', color: 'var(--snow3)', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
        </div>

        {/* Doc count warning */}
        {docWarning && (
          <div style={{ background: 'rgba(232,168,0,0.08)', border: '1px solid rgba(232,168,0,0.2)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 12, color: 'var(--gold)', lineHeight: 1.6 }}>
            ⚠ You already have {currentDocCount} documents — Tech Nation's maximum is {DOC_COUNT.max}. Adding more may weaken your application. Be selective.
          </div>
        )}

        {/* Document slot + Category row */}
        <div className="frow">
          <div className="fg">
            <label>Document # (1–{DOC_COUNT.max})</label>
            <input
              type="number"
              min="1"
              max={DOC_COUNT.max}
              value={form.docNumber}
              onChange={e => set('docNumber', e.target.value)}
              placeholder={`e.g. ${currentDocCount + 1}`}
            />
          </div>
          <div className="fg">
            <label>Category</label>
            <select value={form.cat} onChange={e => set('cat', e.target.value)}>
              <option value="project">Product / Project</option>
              <option value="technical">Technical Contribution</option>
              <option value="community">Community / Mentoring</option>
              <option value="recognition">Award / Recognition</option>
              <option value="publication">Publication / Talk</option>
            </select>
          </div>
        </div>

        {/* Title */}
        <div className="fg">
          <label>Title *</label>
          <input
            ref={titleRef}
            className={titleError ? 'error' : ''}
            type="text"
            value={form.title}
            onChange={e => set('title', e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            placeholder="e.g. JobHunter Pro — AWS SaaS deployed and live"
          />
          {titleError && <div style={{ fontSize: 11, color: 'var(--coral)', marginTop: 4 }}>Title is required</div>}
        </div>

        {/* Date */}
        <div className="fg">
          <label>Date</label>
          <input type="month" value={form.date} onChange={e => set('date', e.target.value)} />
        </div>

        {/* GTV Criterion — mandatory first */}
        <div className="fg">
          <label>GTV Criterion this satisfies</label>
          <select value={form.crit} onChange={e => set('crit', e.target.value)}>
            <optgroup label="Mandatory">
              <option value="mandatory">⭐ Recognised Leader / Potential Leader</option>
            </optgroup>
            <optgroup label="Optional (need 2 of 4)">
              <option value="innovation">⚡ Innovation — new digital concept or product</option>
              <option value="recognition">🏆 Recognition beyond occupation</option>
              <option value="contribution">🔧 Technical / commercial contribution</option>
              <option value="academic">📚 Academic / research contribution</option>
            </optgroup>
          </select>
        </div>

        {/* Description */}
        <div className="fg">
          <label>Description</label>
          <textarea
            value={form.desc}
            onChange={e => set('desc', e.target.value)}
            placeholder="What did you build or do? Be specific — screenshots, links, and metrics make strong evidence."
            rows={3}
          />
        </div>

        {/* Impact */}
        <div className="fg">
          <label>Impact / Metric</label>
          <input
            type="text"
            value={form.impact}
            onChange={e => set('impact', e.target.value)}
            placeholder="e.g. 120 active users, salary 40% above market, 45 GitHub stars"
          />
        </div>

        {/* Link */}
        <div className="fg">
          <label>Proof URL (optional)</label>
          <input
            type="url"
            value={form.link}
            onChange={e => set('link', e.target.value)}
            placeholder="https://github.com/Oluwaseun22/…"
          />
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 9, justifyContent: 'flex-end', marginTop: 22, paddingTop: 20, borderTop: '1px solid var(--wire)' }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-em" onClick={handleSave}>Save Evidence</button>
        </div>
      </div>
    </div>
  )
}
