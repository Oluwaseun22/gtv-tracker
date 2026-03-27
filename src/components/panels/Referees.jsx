import { useState } from 'react'
import { REFEREE_STATUSES } from '../../utils/constants.js'

const BLANK_REF = { name: '', role: '', org: '', status: 'planned', notes: '' }

function StatusBadge({ status }) {
  const s = REFEREE_STATUSES.find(r => r.id === status) ?? REFEREE_STATUSES[0]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 99, fontSize: 10,
      fontFamily: "'DM Mono', monospace", textTransform: 'uppercase',
      letterSpacing: 0.8, border: '1px solid',
      color: s.color,
      background: `${s.color}18`,
      borderColor: `${s.color}33`,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, display: 'inline-block' }} />
      {s.label}
    </span>
  )
}

function RefereeCard({ referee, onUpdate, onDelete }) {
  const [editing, setEditing]       = useState(false)
  const [confirmDel, setConfirmDel] = useState(false)
  const [draft, setDraft]           = useState(referee)

  function save() {
    onUpdate(referee.id, draft)
    setEditing(false)
  }

  function setD(field, val) { setDraft(d => ({ ...d, [field]: val })) }

  if (editing) {
    return (
      <div style={{ background: 'var(--ink2)', border: '1px solid rgba(0,232,122,0.2)', borderRadius: 'var(--r)', padding: 18 }}>
        <div className="frow" style={{ marginBottom: 12 }}>
          <div className="fg" style={{ marginBottom: 0 }}>
            <label>Full Name</label>
            <input value={draft.name} onChange={e => setD('name', e.target.value)} placeholder="Dr. Jane Smith" />
          </div>
          <div className="fg" style={{ marginBottom: 0 }}>
            <label>Status</label>
            <select value={draft.status} onChange={e => setD('status', e.target.value)}>
              {REFEREE_STATUSES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="frow" style={{ marginBottom: 12 }}>
          <div className="fg" style={{ marginBottom: 0 }}>
            <label>Role / Title</label>
            <input value={draft.role} onChange={e => setD('role', e.target.value)} placeholder="CTO / Principal Engineer" />
          </div>
          <div className="fg" style={{ marginBottom: 0 }}>
            <label>Organisation</label>
            <input value={draft.org} onChange={e => setD('org', e.target.value)} placeholder="Google / NHS Digital / …" />
          </div>
        </div>
        <div className="fg" style={{ marginBottom: 12 }}>
          <label>Notes</label>
          <textarea value={draft.notes} onChange={e => setD('notes', e.target.value)} placeholder="How you know them, what they'll cover in the letter…" rows={2} />
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>Cancel</button>
          <button className="btn btn-em btn-sm" onClick={save}>Save</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: 'var(--ink2)', border: '1px solid var(--wire)',
      borderRadius: 'var(--r)', padding: 18,
      transition: 'border-color 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--wire2)'}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--wire)'}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.2px', marginBottom: 3 }}>
            {referee.name || <span style={{ color: 'var(--snow4)', fontStyle: 'italic' }}>Unnamed referee</span>}
          </div>
          {(referee.role || referee.org) && (
            <div style={{ fontSize: 12, color: 'var(--snow3)' }}>
              {[referee.role, referee.org].filter(Boolean).join(' · ')}
            </div>
          )}
        </div>
        <StatusBadge status={referee.status} />
      </div>

      {referee.notes && (
        <div style={{ fontSize: 12, color: 'var(--snow3)', lineHeight: 1.6, marginBottom: 10, borderTop: '1px solid var(--wire)', paddingTop: 8 }}>
          {referee.notes}
        </div>
      )}

      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
        {confirmDel ? (
          <>
            <span style={{ fontSize: 11, color: 'var(--snow3)', alignSelf: 'center' }}>Remove?</span>
            <button className="btn btn-danger" onClick={() => onDelete(referee.id)}>Yes</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmDel(false)}>No</button>
          </>
        ) : (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => { setDraft(referee); setEditing(true) }}>Edit</button>
            <button className="btn btn-danger" onClick={() => setConfirmDel(true)}>Remove</button>
          </>
        )}
      </div>
    </div>
  )
}

export default function Referees({ referees, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false)
  const [newRef, setNewRef]     = useState(BLANK_REF)

  function setN(field, val) { setNewRef(r => ({ ...r, [field]: val })) }

  function handleAdd() {
    if (!newRef.name.trim()) return
    onAdd({ ...newRef, name: newRef.name.trim() })
    setNewRef(BLANK_REF)
    setShowForm(false)
  }

  const received  = referees.filter(r => r.status === 'received').length
  const confirmed = referees.filter(r => r.status === 'confirmed' || r.status === 'received').length

  return (
    <div className="panel-enter">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 4 }}>
            Referees
          </div>
          <div style={{ fontSize: 12, color: 'var(--snow3)' }}>
            Tech Nation requires 3 recommendation letters from senior, credible, "Google-able" people
          </div>
        </div>
        {!showForm && (
          <button className="btn btn-em" onClick={() => setShowForm(true)}>
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Referee
          </button>
        )}
      </div>

      {/* Progress summary */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 22,
      }}>
        {[
          { label: 'Total tracked', val: referees.length, max: 3, color: 'var(--snow)' },
          { label: 'Confirmed',     val: confirmed,        max: 3, color: 'var(--sapphire)' },
          { label: 'Letters received', val: received,      max: 3, color: 'var(--em)' },
        ].map(({ label, val, max, color }) => (
          <div key={label} style={{ background: 'var(--ink2)', border: '1px solid var(--wire)', borderRadius: 'var(--r)', padding: '14px 18px' }}>
            <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--snow4)', marginBottom: 8 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'DM Mono', monospace", letterSpacing: '-1px', color, lineHeight: 1, marginBottom: 6 }}>
              {val}<span style={{ fontSize: 13, color: 'var(--snow4)', fontWeight: 400 }}>/{max}</span>
            </div>
            <div style={{ height: 3, background: 'var(--ink4)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${Math.min(100, (val / max) * 100)}%`, background: color, borderRadius: 99, transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
            </div>
          </div>
        ))}
      </div>

      {/* What makes a good referee */}
      <div style={{ background: 'linear-gradient(135deg, rgba(61,127,255,0.07), rgba(0,232,122,0.03))', border: '1px solid rgba(61,127,255,0.15)', borderRadius: 'var(--r)', padding: '14px 18px', marginBottom: 22 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sapphire)', marginBottom: 8 }}>What Tech Nation looks for in referees</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 20px' }}>
          {[
            'Senior enough to assess your work credibly',
            'Independently "Google-able" (verifiable online)',
            'Explains how they know you and your work',
            'Covers your impact, not just your character',
            'Addresses why the UK should have you',
            'From outside your immediate team ideally',
          ].map((tip, i) => (
            <div key={i} style={{ fontSize: 11, color: 'var(--snow3)', display: 'flex', gap: 6, paddingBottom: 3 }}>
              <span style={{ color: 'var(--snow4)', flexShrink: 0 }}>→</span>{tip}
            </div>
          ))}
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div style={{ background: 'var(--ink2)', border: '1px solid rgba(0,232,122,0.2)', borderRadius: 'var(--r)', padding: 18, marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>New Referee</div>
          <div className="frow">
            <div className="fg">
              <label>Full Name *</label>
              <input value={newRef.name} onChange={e => setN('name', e.target.value)} placeholder="Dr. Jane Smith" />
            </div>
            <div className="fg">
              <label>Status</label>
              <select value={newRef.status} onChange={e => setN('status', e.target.value)}>
                {REFEREE_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div className="frow">
            <div className="fg">
              <label>Role / Title</label>
              <input value={newRef.role} onChange={e => setN('role', e.target.value)} placeholder="CTO / VP Engineering" />
            </div>
            <div className="fg">
              <label>Organisation</label>
              <input value={newRef.org} onChange={e => setN('org', e.target.value)} placeholder="Google / Skyscanner / NHS…" />
            </div>
          </div>
          <div className="fg">
            <label>Notes</label>
            <textarea value={newRef.notes} onChange={e => setN('notes', e.target.value)} placeholder="How you know them, what aspect of your work they'll speak to…" rows={2} />
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-em" onClick={handleAdd}>Add Referee</button>
          </div>
        </div>
      )}

      {/* Referee cards */}
      {referees.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--snow4)' }}>
          <div style={{ fontSize: 36, marginBottom: 12, opacity: 0.3 }}>✉</div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>
            No referees tracked yet.<br />
            Add the people you plan to ask for recommendation letters.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {referees.map(r => (
            <RefereeCard key={r.id} referee={r} onUpdate={onUpdate} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
