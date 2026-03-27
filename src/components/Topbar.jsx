import { TABS } from '../utils/constants.js'

const TAB_TITLES = Object.fromEntries(TABS.map(t => [t.id, t.label]))

export default function Topbar({ activeTab, onAddEvidence, onGoAI }) {
  return (
    <div style={{
      height: 'var(--topbar)', flexShrink: 0,
      borderBottom: '1px solid var(--wire)',
      background: 'rgba(8,11,16,0.8)', backdropFilter: 'blur(20px)',
      display: 'flex', alignItems: 'center', padding: '0 28px', gap: 12,
      position: 'relative', zIndex: 5,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.3px' }}>
          {TAB_TITLES[activeTab] || 'Dashboard'}
        </div>
        <div style={{ fontSize: 11, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace", marginTop: 1 }}>
          GTV Digital Technology · Exceptional Promise · Tech Nation
        </div>
      </div>
      <button className="btn btn-ghost btn-sm" onClick={onGoAI}>✦ Generate</button>
      <button className="btn btn-em" onClick={onAddEvidence}>
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add Evidence
      </button>
    </div>
  )
}
