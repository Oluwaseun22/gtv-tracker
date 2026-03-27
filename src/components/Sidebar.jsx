// ─────────────────────────────────────────────
// Sidebar — left navigation panel
// Receives: activeTab, onTabChange, stats
// Knows nothing about evidence data directly
// ─────────────────────────────────────────────
import { TABS } from '../utils/constants.js'

export default function Sidebar({ activeTab, onTabChange, stats }) {
  return (
    <aside style={{
      width: 'var(--sidebar)', flexShrink: 0,
      background: 'rgba(8,11,16,0.94)',
      backdropFilter: 'blur(28px)',
      borderRight: '1px solid var(--wire)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', overflow: 'hidden',
      position: 'relative', zIndex: 10,
    }}
    className="hide-mobile"
    >
      {/* Sidebar right-edge green glow */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 1, height: '100%',
        background: 'linear-gradient(to bottom, transparent, var(--em), transparent)',
        opacity: 0.2,
      }} />

      {/* Top section */}
      <div style={{ padding: '22px 18px 16px', borderBottom: '1px solid var(--wire)' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg, #00e87a, #00a854)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18, fontWeight: 600, color: '#021a0e', letterSpacing: '-1px',
            boxShadow: '0 0 28px rgba(0,232,122,0.4), 0 0 60px rgba(0,232,122,0.15), inset 0 1px 0 rgba(255,255,255,0.2)',
          }}>
            GT
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.3px', color: 'var(--snow)' }}>
              GTV Tracker
            </div>
            <div style={{ fontSize: 10, color: 'var(--snow3)', fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1, marginTop: 1 }}>
              Segun Toriola
            </div>
          </div>
        </div>

        {/* Readiness meter */}
        <div style={{ background: 'var(--ink3)', border: '1px solid var(--wire)', borderRadius: 10, padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1, color: 'var(--snow3)' }}>
              GTV Readiness
            </span>
            <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--em)', fontFamily: "'DM Mono', monospace", lineHeight: 1, transition: 'all 0.6s ease' }}>
              {stats.readinessPct}%
            </span>
          </div>
          <div style={{ height: 3, background: 'var(--ink5)', borderRadius: 99, position: 'relative', overflow: 'visible' }}>
            <div style={{
              height: '100%',
              width: `${stats.readinessPct}%`,
              background: 'linear-gradient(90deg, #00a854, #00e87a, #80ffb8)',
              borderRadius: 99,
              transition: 'width 1s cubic-bezier(0.16,1,0.3,1)',
              boxShadow: '0 0 10px rgba(0,232,122,0.7)',
              position: 'relative',
            }}>
              {/* Glowing dot at fill end */}
              <div style={{
                position: 'absolute', right: -1, top: '50%', transform: 'translateY(-50%)',
                width: 7, height: 7, borderRadius: '50%', background: '#80ffb8',
                boxShadow: '0 0 8px rgba(128,255,184,0.9)',
              }} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 9, color: 'var(--snow4)', fontFamily: "'DM Mono', monospace" }}>
            <span>Building</span><span>Ready</span>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: 10, overflowY: 'auto' }}>
        <div style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1.4, color: 'var(--snow4)', padding: '8px 8px 3px' }}>
          Overview
        </div>

        <NavItem tab={TABS[0]} active={activeTab === 'dashboard'} onClick={() => onTabChange('dashboard')} badge={null} />

        <div style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1.4, color: 'var(--snow4)', padding: '10px 8px 3px' }}>
          Evidence
        </div>

        <NavItem tab={TABS[1]} active={activeTab === 'evidence'}  onClick={() => onTabChange('evidence')}  badge={stats.total} />
        <NavItem tab={TABS[2]} active={activeTab === 'criteria'}  onClick={() => onTabChange('criteria')}  badge={`${stats.criteriaMet}/4`} />
        <NavItem tab={TABS[3]} active={activeTab === 'referees'}  onClick={() => onTabChange('referees')}  badge={`${stats.refereesReceived}/3`} />
        <NavItem tab={TABS[4]} active={activeTab === 'timeline'}  onClick={() => onTabChange('timeline')}  badge={null} />

        <div style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: 1.4, color: 'var(--snow4)', padding: '10px 8px 3px' }}>
          Generate
        </div>

        <NavItem tab={TABS[5]} active={activeTab === 'ai'} onClick={() => onTabChange('ai')} badge={null} />
      </nav>

      {/* Footer */}
      <div style={{ padding: '12px 14px', borderTop: '1px solid var(--wire)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--ink3)', border: '1px solid var(--wire)',
          borderRadius: 10, padding: '11px 13px',
        }}>
          <span style={{ fontSize: 20 }}>🎯</span>
          <div>
            <div style={{ fontSize: 10, color: 'var(--snow3)', textTransform: 'uppercase', letterSpacing: 0.6, fontFamily: "'DM Mono', monospace" }}>
              Application target
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)', fontFamily: "'DM Mono', monospace" }}>
              Early 2028
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function NavItem({ tab, active, onClick, badge }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 9,
        padding: '9px 10px', borderRadius: 'var(--rs)',
        cursor: 'pointer', transition: 'all 0.15s',
        color: active ? 'var(--em)' : 'var(--snow3)',
        fontSize: 13, marginBottom: 2,
        fontWeight: active ? 500 : 400,
        border: `1px solid ${active ? 'rgba(0,232,122,0.15)' : 'transparent'}`,
        background: active ? 'linear-gradient(135deg, rgba(0,232,122,0.1), rgba(0,232,122,0.03))' : 'transparent',
        position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--ink3)'; e.currentTarget.style.color = 'var(--snow2)'; } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--snow3)'; } }}
    >
      {/* Active indicator */}
      {active && (
        <div style={{
          position: 'absolute', left: 0, top: '20%', height: '60%', width: 2,
          background: 'var(--em)', borderRadius: '0 2px 2px 0',
          boxShadow: '0 0 8px rgba(0,232,122,0.6)',
        }} />
      )}
      <span style={{ fontSize: 13, width: 18, textAlign: 'center', flexShrink: 0, opacity: active ? 1 : 0.7 }}>
        {tab.icon}
      </span>
      {tab.label}
      {badge !== null && badge !== undefined && (
        <span style={{
          marginLeft: 'auto',
          background: active ? 'rgba(0,232,122,0.12)' : 'var(--ink4)',
          border: `1px solid ${active ? 'rgba(0,232,122,0.18)' : 'var(--wire)'}`,
          borderRadius: 99, padding: '1px 8px',
          fontSize: 10, fontFamily: "'DM Mono', monospace",
          color: active ? 'var(--em)' : 'var(--snow4)',
        }}>
          {badge}
        </span>
      )}
    </div>
  )
}
