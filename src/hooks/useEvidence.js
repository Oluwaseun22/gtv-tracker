import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { STORAGE_KEY, REFEREE_STORAGE_KEY, DOC_COUNT } from '../utils/constants.js'

function loadFromStorage(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    console.warn(`GTV Tracker: localStorage key "${key}" was corrupted, resetting.`)
    return []
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (err) {
    console.warn('GTV Tracker: could not save to localStorage.', err)
  }
}

export function useEvidence() {
  const [evidence, setEvidence] = useState(() => loadFromStorage(STORAGE_KEY))
  const [referees, setReferees] = useState(() => loadFromStorage(REFEREE_STORAGE_KEY))

  const evidenceFirstMount = useRef(true)
  const refereesFirstMount = useRef(true)

  useEffect(() => {
    if (evidenceFirstMount.current) { evidenceFirstMount.current = false; return }
    saveToStorage(STORAGE_KEY, evidence)
  }, [evidence])

  useEffect(() => {
    if (refereesFirstMount.current) { refereesFirstMount.current = false; return }
    saveToStorage(REFEREE_STORAGE_KEY, referees)
  }, [referees])

  // ── Evidence actions ──────────────────────
  const addEvidence = useCallback((item) => {
    const id = Date.now()
    setEvidence(prev => [{ ...item, id }, ...prev])
    return id
  }, [])

  const removeEvidence = useCallback((id) => {
    setEvidence(prev => prev.filter(e => e.id !== id))
  }, [])

  // ── Referee actions ───────────────────────
  const addReferee = useCallback((referee) => {
    const id = Date.now()
    setReferees(prev => [...prev, { ...referee, id }])
    return id
  }, [])

  const updateReferee = useCallback((id, changes) => {
    setReferees(prev => prev.map(r => r.id === id ? { ...r, ...changes } : r))
  }, [])

  const removeReferee = useCallback((id) => {
    setReferees(prev => prev.filter(r => r.id !== id))
  }, [])

  // ── Derived stats ─────────────────────────
  const stats = useMemo(() => {
    const total        = evidence.length
    const projects     = evidence.filter(e => e.cat === 'project').length
    const criteriaIds  = [...new Set(evidence.filter(e => e.crit && e.crit !== 'mandatory').map(e => e.crit))]
    const criteriaMet  = criteriaIds.length
    const mandatoryMet = evidence.some(e => e.crit === 'mandatory')
    const docCount     = total  // each evidence item = one document
    const docStatus    = docCount >= DOC_COUNT.max ? 'over'
                       : docCount >= DOC_COUNT.min ? 'ready'
                       : 'building'
    const refereesConfirmed = referees.filter(r => r.status === 'confirmed' || r.status === 'received').length
    const refereesReceived  = referees.filter(r => r.status === 'received').length

    const daysToTarget = Math.max(
      0,
      Math.round((new Date('2028-01-01') - new Date()) / 86_400_000)
    )

    // Readiness: mandatory(25%) + criteria(35%) + docs(25%) + referees(15%)
    const readinessPct = Math.min(100, Math.round(
      (mandatoryMet ? 25 : 0) +
      Math.min(35, (criteriaMet / 2) * 35) +
      Math.min(25, (docCount / DOC_COUNT.min) * 25) +
      (refereesReceived / 3) * 15
    ))

    return {
      total, projects, criteriaIds, criteriaMet, mandatoryMet,
      docCount, docStatus, daysToTarget, readinessPct,
      refereesConfirmed, refereesReceived,
    }
  }, [evidence, referees])

  return {
    evidence, addEvidence, removeEvidence,
    referees, addReferee, updateReferee, removeReferee,
    stats,
  }
}
