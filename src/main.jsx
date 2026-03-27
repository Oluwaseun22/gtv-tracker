// ─────────────────────────────────────────────
// main.jsx — Entry point
//
// This is the first file Vite runs. It imports
// global CSS (once, here, not in every component)
// and mounts the React app into <div id="root">
// in public/index.html.
//
// StrictMode runs every component twice in
// development to catch side-effect bugs early.
// It has zero effect on production builds.
// ─────────────────────────────────────────────
import { StrictMode } from 'react'
import { createRoot }  from 'react-dom/client'
import './styles/globals.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
