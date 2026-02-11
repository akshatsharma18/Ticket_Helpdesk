import { useState } from 'react'
import './Header.css'

function Header({ onMenuToggle, currentUser }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications] = useState([
    { id: 1, message: 'New response on TKT-001', time: '5 min ago', unread: true },
    { id: 2, message: 'Ticket TKT-004 was assigned to you', time: '30 min ago', unread: true },
    { id: 3, message: 'Customer replied on TKT-003', time: '2 hours ago', unread: false },
    { id: 4, message: 'SLA warning on TKT-005', time: '1 day ago', unread: false },
  ])

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuToggle} title="Toggle sidebar">
          ☰
        </button>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tickets, customers, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      <div className="header-right">
        <div className="notifications-wrapper">
          <button
            className="header-icon-btn notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <span className="notification-icon">🔔</span>
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="dropdown-header">
                <h4>Notifications</h4>
              </div>
              <div className="notifications-list">
                {notifications.length > 0 ? (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      className={`notification-item ${notif.unread ? 'unread' : ''}`}
                    >
                      <p className="notification-message">{notif.message}</p>
                      <span className="notification-time">{notif.time}</span>
                    </div>
                  ))
                ) : (
                  <p className="empty-notifications">No notifications</p>
                )}
              </div>
              <div className="dropdown-footer">
                <button className="view-all-btn">View all</button>
              </div>
            </div>
          )}
        </div>

        <button className="header-icon-btn" title="Help">
          ❓
        </button>

        <button
          className="profile-btn"
          title={`Logged in as ${currentUser}`}
        >
          <div className="profile-avatar">
            {currentUser.charAt(0).toUpperCase()}
          </div>
        </button>
      </div>
    </header>
  )
}

export default Header
