import './TicketList.css'

function TicketList({ tickets, selectedTicket, onSelectTicket }) {
  const getPriorityClass = (priority) => {
    return priority.toLowerCase().replace(/\s+/g, '-')
  }

  const getStatusColor = (status) => {
    const statusMap = {
      'Open': '#fbbf24',
      'In Progress': '#60a5fa',
      'Closed': '#34d399',
      'Critical': '#f87171'
    }
    return statusMap[status] || '#d1d5db'
  }

  return (
    <div className="ticket-list">
      <div className="ticket-list-header">
        <h2>Support Tickets</h2>
        <span className="ticket-count">{tickets.length}</span>
      </div>

      <div className="tickets-container">
        {tickets.map(ticket => (
          <div
            key={ticket.id}
            className={`ticket-card ${selectedTicket?.id === ticket.id ? 'active' : ''}`}
            onClick={() => onSelectTicket(ticket)}
          >
            <div className="ticket-card-header">
              <div className="ticket-id-section">
                <h4 className="ticket-id">{ticket.id}</h4>
                <span
                  className={`status-badge status-${getPriorityClass(ticket.status)}`}
                  style={{ borderLeftColor: getStatusColor(ticket.status) }}
                >
                  {ticket.status}
                </span>
              </div>
              <div className="ticket-priority">
                <span className={`priority-dot priority-${getPriorityClass(ticket.priority)}`}></span>
              </div>
            </div>

            <h3 className="ticket-subject">{ticket.subject}</h3>

            <p className="ticket-snippet">{ticket.snippet}</p>

            <div className="ticket-card-footer">
              <div className="ticket-meta">
                <span className="meta-item">
                  <span className="meta-icon">💬</span>
                  {ticket.messages}
                </span>
                <span className="meta-item">
                  <span className="meta-icon">👁️</span>
                  {ticket.watchers.length}
                </span>
              </div>
              <div className="ticket-assignee">
                <span className="assignee-avatar">{ticket.assignedAvatar}</span>
                <span className="assignee-name">{ticket.assignedTo}</span>
              </div>
            </div>

            <div className="ticket-timestamp">
              {ticket.timestamp}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TicketList
