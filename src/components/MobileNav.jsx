// ─────────────────────────────────────────────
// MobileNav — bottom navigation bar for mobile
//
// WHY EXTRACTED?
// Defining a component inside another component
// means React sees a brand new component type
// on every render and unmounts/remounts it
// instead of just re-rendering. Extracting it
// here fixes that — React can now diff it
// properly and only update what changed.
// ─────────────────────────────────────────────
import { TABS } from '../utils/constants.js'

export default function MobileNav({ activeTab, onTabChange }) {
  return (
    <div
      className="hide-desktop"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(8,11,16,0.96)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--wire)',
        display: 'flex', flexDirection: 'row', gap: 2,
        padding: '10px 12px calc(10px + env(safe-area-inset-bottom))',
      }}
    >
      {TABS.map(tab => {
        const isActive = activeTab === tab.id
        return (
          <div
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 3, padding: '6px 4px',
              borderRadius: 8, cursor: 'pointer', transition: 'all 0.14s',
              color: isActive ? 'var(--em)' : 'var(--snow4)',
              background: isActive ? 'var(--em-low)' : 'transparent',
              border: `1px solid ${isActive ? 'rgba(0,232,122,0.12)' : 'transparent'}`,
            }}
          >
            <span style={{ fontSize: 16 }}>{tab.icon}</span>
            <span style={{
              fontSize: 9, fontFamily: "'DM Mono', monospace",
              textTransform: 'uppercase', letterSpacing: 0.5,
            }}>
              {tab.label.split(' ')[0]}
            </span>
          </div>
        )
      })}
    </div>
  )
}
