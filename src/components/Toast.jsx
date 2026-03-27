// ─────────────────────────────────────────────
// Toast — notification component
// Receives: { message, sub, icon, visible }
// Parent controls visibility via useState
// ─────────────────────────────────────────────
import { useEffect, useRef } from 'react'

const styles = {
  toast: {
    position: 'fixed', bottom: 28, right: 28, zIndex: 10000,
    background: 'var(--ink3)',
    border: '1px solid rgba(0,232,122,0.25)',
    borderRadius: 12, padding: '13px 18px',
    display: 'flex', alignItems: 'center', gap: 10,
    boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,232,122,0.1)',
    maxWidth: 320, pointerEvents: 'none',
    transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
  },
  visible:   { transform: 'translateY(0)',  opacity: 1 },
  hidden:    { transform: 'translateY(12px)', opacity: 0 },
  icon:      { fontSize: 18 },
  text:      { fontSize: 13, color: 'var(--snow)', fontWeight: 500 },
  sub:       { fontSize: 11, color: 'var(--snow3)', marginTop: 1 },
}

// On mobile, toast sits above the bottom nav bar
const mobileStyle = window.innerWidth <= 860
  ? { bottom: 80 }
  : {}

export default function Toast({ message, sub, icon, visible }) {
  return (
    <div style={{
      ...styles.toast,
      ...mobileStyle,
      ...(visible ? styles.visible : styles.hidden),
    }}>
      <span style={styles.icon}>{icon}</span>
      <div>
        <div style={styles.text}>{message}</div>
        {sub && <div style={styles.sub}>{sub}</div>}
      </div>
    </div>
  )
}
