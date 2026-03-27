import { useState, useCallback, useRef } from 'react'

import { useEvidence }  from './hooks/useEvidence.js'
import { TABS }         from './utils/constants.js'

import Sidebar          from './components/Sidebar.jsx'
import Topbar           from './components/Topbar.jsx'
import Toast            from './components/Toast.jsx'
import Modal            from './components/Modal.jsx'
import MobileNav        from './components/MobileNav.jsx'

import Dashboard        from './components/panels/Dashboard.jsx'
import EvidenceLog      from './components/panels/EvidenceLog.jsx'
import CriteriaTracker  from './components/panels/CriteriaTracker.jsx'
import Referees         from './components/panels/Referees.jsx'
import Timeline         from './components/panels/Timeline.jsx'
import AIDocuments      from './components/panels/AIDocuments.jsx'

export default function App() {
  const {
    evidence, addEvidence, removeEvidence,
    referees, addReferee, updateReferee, removeReferee,
    stats,
  } = useEvidence()

  const [activeTab, setActiveTab] = useState('dashboard')
  const [modalOpen, setModalOpen] = useState(false)
  const [toast,     setToast]     = useState({ visible: false, message: '', sub: '', icon: '✓' })
  const [newestId,  setNewestId]  = useState(null)
  const toastTimer = useRef(null)

  function showToast(icon, message, sub = '') {
    clearTimeout(toastTimer.current)
    setToast({ visible: true, icon, message, sub })
    toastTimer.current = setTimeout(
      () => setToast(t => ({ ...t, visible: false })),
      3200
    )
  }

  const handleSave = useCallback((item) => {
    const id = addEvidence(item)
    setNewestId(id)
    showToast('✓', 'Evidence logged', item.title.length > 42 ? item.title.slice(0, 42) + '…' : item.title)
  }, [addEvidence])

  const handleDelete = useCallback((id) => {
    removeEvidence(id)
    showToast('🗑️', 'Evidence removed')
  }, [removeEvidence])

  const handleAddReferee = useCallback((referee) => {
    addReferee(referee)
    showToast('✉', 'Referee added', referee.name)
  }, [addReferee])

  const handleUpdateReferee = useCallback((id, changes) => {
    updateReferee(id, changes)
    showToast('✓', 'Referee updated')
  }, [updateReferee])

  const handleDeleteReferee = useCallback((id) => {
    removeReferee(id)
    showToast('🗑️', 'Referee removed')
  }, [removeReferee])

  function goTab(tab) {
    setActiveTab(tab)
    if (tab !== 'evidence' && tab !== 'dashboard') setNewestId(null)
  }

  return (
    <>
      <div className="atm atm-1" />
      <div className="atm atm-2" />
      <div className="atm atm-3" />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', height: '100vh', overflow: 'hidden' }}>
        <Sidebar activeTab={activeTab} onTabChange={goTab} stats={stats} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          <Topbar
            activeTab={activeTab}
            onAddEvidence={() => setModalOpen(true)}
            onGoAI={() => goTab('ai')}
          />

          <div className="content-area" style={{ flex: 1, overflowY: 'auto', padding: '32px 30px 40px' }}>
            {activeTab === 'dashboard' && (
              <Dashboard
                evidence={evidence}
                stats={stats}
                onAddEvidence={() => setModalOpen(true)}
                onViewAll={() => goTab('evidence')}
                newestId={newestId}
              />
            )}
            {activeTab === 'evidence' && (
              <EvidenceLog
                evidence={evidence}
                onDelete={handleDelete}
                onAdd={() => setModalOpen(true)}
                newestId={newestId}
              />
            )}
            {activeTab === 'criteria'  && <CriteriaTracker evidence={evidence} />}
            {activeTab === 'referees'  && (
              <Referees
                referees={referees}
                onAdd={handleAddReferee}
                onUpdate={handleUpdateReferee}
                onDelete={handleDeleteReferee}
              />
            )}
            {activeTab === 'timeline'  && <Timeline evidence={evidence} />}
            {activeTab === 'ai'        && <AIDocuments evidence={evidence} />}
          </div>
        </div>
      </div>

      <MobileNav activeTab={activeTab} onTabChange={goTab} />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        currentDocCount={evidence.length}
      />

      <Toast
        visible={toast.visible}
        icon={toast.icon}
        message={toast.message}
        sub={toast.sub}
      />
    </>
  )
}
