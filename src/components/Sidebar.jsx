import { useState } from 'react'
import './Sidebar.css'

function Sidebar({ currentUser, onLogout, isOpen }) {
  const [customViews, setCustomViews] = useState([
    { id: 1, name: 'High Priority Tickets', icon: '🔴' },
    { id: 2, name: 'Waiting for Customer', icon: '⏳' },
    { id: 3, name: 'Escalated Issues', icon: '⚠️' },
  ])

  const [activeView, setActiveView] = useState('inbox')
  const [showNewViewInput, setShowNewViewInput] = useState(false)
  const [newViewName, setNewViewName] = useState('')

  const mainViews = [
    { id: 'inbox', label: 'Inbox', icon: '📥', count: 12 },
    { id: 'assigned', label: 'Assigned to me', icon: '👤', count: 5 },
    { id: 'open', label: 'Open', icon: '🔓', count: 28 },
    { id: 'progress', label: 'In Progress', icon: '⚙️', count: 8 },
    { id: 'closed', label: 'Closed', icon: '✓', count: 142 },
  ]

  const handleAddView = () => {
    if (newViewName.trim()) {
      const newView = {
        id: customViews.length + 1,
        name: newViewName,
        icon: '📌',
      }
      setCustomViews([...customViews, newView])
      setNewViewName('')
      setShowNewViewInput(false)
    }
  }

  const handleDeleteView = (id) => {
    setCustomViews(customViews.filter(view => view.id !== id))
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">Capacity</span>
        </div>
      </div>

      <div className="sidebar-main">
        <section className="sidebar-section">
          <h3 className="section-title">Views</h3>
          <nav className="views-list">
            {mainViews.map(view => (
              <button
                key={view.id}
                className={`view-item ${activeView === view.id ? 'active' : ''}`}
                onClick={() => setActiveView(view.id)}
              >
                <span className="view-icon">{view.icon}</span>
                <span className="view-label">{view.label}</span>
                <span className="view-count">{view.count}</span>
              </button>
            ))}
          </nav>
        </section>

        <section className="sidebar-section">
          <div className="section-header">
            <h3 className="section-title">Custom Views</h3>
            <button
              className="add-view-btn"
              onClick={() => setShowNewViewInput(!showNewViewInput)}
              title="Add custom view"
            >
              +
            </button>
          </div>

          {showNewViewInput && (
            <div className="new-view-input-wrapper">
              <input
                type="text"
                className="new-view-input"
                placeholder="View name..."
                value={newViewName}
                onChange={(e) => setNewViewName(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleAddView()
                }}
                autoFocus
              />
              <div className="input-actions">
                <button
                  className="input-btn save"
                  onClick={handleAddView}
                  disabled={!newViewName.trim()}
                >
                  Save
                </button>
                <button
                  className="input-btn cancel"
                  onClick={() => {
                    setShowNewViewInput(false)
                    setNewViewName('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {customViews.length > 0 && (
            <nav className="custom-views-list">
              {customViews.map(view => (
                <div key={view.id} className="custom-view-item">
                  <button className="custom-view-btn">
                    <span className="view-icon">{view.icon}</span>
                    <span className="view-label">{view.name}</span>
                  </button>
                  <button
                    className="delete-view-btn"
                    onClick={() => handleDeleteView(view.id)}
                    title="Delete view"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </nav>
          )}

          {customViews.length === 0 && !showNewViewInput && (
            <p className="empty-state">No custom views yet</p>
          )}
        </section>
      </div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            {currentUser.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <p className="user-name">{currentUser}</p>
            <p className="user-role">Support Agent</p>
          </div>
        </div>
        <button
          className="logout-btn"
          onClick={onLogout}
          title="Sign out"
        >
          🚪
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
