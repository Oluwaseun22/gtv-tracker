// ─────────────────────────────────────────────
// EvidenceCard
// Displays one evidence item. Handles its own
// delete confirmation state inline — no browser
// confirm() dialog. Clean, contained.
// ─────────────────────────────────────────────
import { useState } from 'react'
import { CATEGORIES } from '../utils/constants.js'

export default function EvidenceCard({ item, onDelete, isNew = false }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const cat = CATEGORIES[item.cat] ?? { label: item.cat, css: '' }

  return (
    <div
      className={isNew ? 'ev-card new-card' : 'ev-card'}
      style={{
        background: 'var(--ink2)',
        border: '1px solid var(--wire)',
        borderRadius: 'var(--r)',
        padding: 18,
        transition: 'all 0.2s',
        position: 'relative',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--wire2)'
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 20px 56px rgba(0,0,0,0.55)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--wire)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Head row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span className={`ev-badge ${cat.css}`}>{cat.label}</span>
        <span style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace" }}>
          {item.date || ''}
        </span>
      </div>

      {/* Title */}
      <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.2px', marginBottom: 6, lineHeight: 1.35, color: 'var(--snow)' }}>
        {item.title}
      </div>

      {/* Description */}
      {item.desc && (
        <div style={{ fontSize: 12, color: 'var(--snow3)', lineHeight: 1.65, marginBottom: 10 }}>
          {item.desc}
        </div>
      )}

      {/* Impact metric */}
      {item.impact && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,232,122,0.05)',
          border: '1px solid rgba(0,232,122,0.12)',
          borderRadius: 6, padding: '7px 11px', marginBottom: 11,
        }}>
          <span style={{ color: 'var(--em)', fontWeight: 700, fontSize: 11 }}>→</span>
          <span style={{ color: 'var(--snow)', fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
            {item.impact}
          </span>
        </div>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{
          fontSize: 10, fontFamily: "'DM Mono', monospace",
          color: 'var(--snow4)', background: 'var(--ink4)',
          border: '1px solid var(--wire)', borderRadius: 4,
          padding: '2px 8px', marginRight: 'auto',
        }}>
          {item.crit}
        </span>

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            style={{ textDecoration: 'none' }}
          >
            View ↗
          </a>
        )}

        {/* Inline delete confirmation — no browser dialog */}
        {confirmDelete ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, color: 'var(--snow3)' }}>Remove?</span>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(item.id)}
            >
              Yes
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setConfirmDelete(false)}
            >
              No
            </button>
          </div>
        ) : (
          <button
            className="btn btn-danger"
            onClick={() => setConfirmDelete(true)}
          >
            Remove
          </button>
        )}
      </div>

      </div>
  )
}
