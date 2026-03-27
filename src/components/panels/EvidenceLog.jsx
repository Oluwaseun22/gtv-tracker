import { useState } from 'react'
import EvidenceCard from '../EvidenceCard.jsx'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'technical', label: 'Technical' },
  { id: 'project', label: 'Projects' },
  { id: 'community', label: 'Community' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'publication', label: 'Publications' },
]

export default function EvidenceLog({ evidence, onDelete, onAdd, newestId }) {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? evidence : evidence.filter(e => e.cat === filter)

  return (
    <div className="panel-enter">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-1.5px', lineHeight: 1 }}>
            Evidence Log
          </div>
          <div style={{ fontSize: 12, color: 'var(--snow3)', marginTop: 4 }}>Every achievement that builds your GTV case</div>
        </div>
        <button className="btn btn-em" onClick={onAdd}>
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Evidence
        </button>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '5px 13px', borderRadius: 99, cursor: 'pointer', transition: 'all 0.14s',
              fontSize: 12, fontFamily: "'DM Mono', monospace", border: '1px solid',
              background: filter === f.id ? 'var(--em-low)' : 'var(--ink2)',
              borderColor: filter === f.id ? 'rgba(0,232,122,0.2)' : 'var(--wire)',
              color: filter === f.id ? 'var(--em)' : 'var(--snow4)',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 20px', color: 'var(--snow4)' }}>
          <div style={{ fontSize: 42, marginBottom: 14, opacity: 0.35 }}>📋</div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>
            No {filter === 'all' ? '' : filter + ' '}evidence yet.
            <br />Click <strong style={{ color: 'var(--snow3)' }}>Add Evidence</strong> to begin.
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 13 }}>
          {filtered.map(item => (
            <EvidenceCard key={item.id} item={item} onDelete={onDelete} isNew={item.id === newestId} />
          ))}
        </div>
      )}
    </div>
  )
}
