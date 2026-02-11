import { useState } from 'react'
import MessageList from './MessageList'
import MessageComposer from './MessageComposer'
import KnowledgeBase from './KnowledgeBase'
import LiveEditIndicators from './LiveEditIndicators'
import './TicketDetails.css'

function TicketDetails({ ticket, currentUser }) {
  const [activeTab, setActiveTab] = useState('messages')
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Customer',
      avatar: '👤',
      timestamp: '2024-02-09 10:30 AM',
      content: 'Hi, I\'m unable to complete payment at checkout. The API keeps returning an error.',
      isPublic: true,
      type: 'customer'
    },
    {
      id: 2,
      sender: 'Sarah Johnson',
      avatar: '👩',
      timestamp: '2024-02-09 10:45 AM',
      content: 'Thanks for reporting this. I\'m investigating the payment gateway integration. Can you confirm which payment method you used?',
      isPublic: true,
      type: 'support'
    },
    {
      id: 3,
      sender: 'Sarah Johnson',
      avatar: '👩',
      timestamp: '2024-02-09 11:00 AM',
      content: 'I found the issue - our merchant account is missing the required API keys for this payment method.',
      isPublic: false,
      type: 'internal'
    },
    {
      id: 4,
      sender: 'Sarah Johnson',
      avatar: '👩',
      timestamp: '2024-02-09 11:15 AM',
      content: 'Can you try again? We\'ve updated the configuration and the payment gateway should work now.',
      isPublic: true,
      type: 'support'
    }
  ])

  const handleSendMessage = (content, isPublic) => {
    const newMessage = {
      id: messages.length + 1,
      sender: currentUser.charAt(0).toUpperCase() + currentUser.slice(1),
      avatar: currentUser.charAt(0).toUpperCase(),
      timestamp: new Date().toLocaleString(),
      content,
      isPublic,
      type: 'support'
    }
    setMessages([...messages, newMessage])
  }

  const publicMessages = messages.filter(m => m.isPublic)
  const privateNotes = messages.filter(m => !m.isPublic)

  return (
    <div className="ticket-details">
      <div className="details-header">
        <div className="ticket-info">
          <h2 className="ticket-subject-detail">{ticket.subject}</h2>
          <div className="ticket-details-meta">
            <span className="detail-meta">{ticket.id}</span>
            <span className="detail-meta">•</span>
            <span className="detail-meta" style={{ color: '#6b7280' }}>
              {ticket.assignedTo}
            </span>
            <span className="detail-meta">•</span>
            <span className="detail-meta priority-high">{ticket.priority}</span>
          </div>
        </div>

        <div className="details-actions">
          <button className="action-btn" title="Edit ticket">
            ✎
          </button>
          <button className="action-btn" title="Add to knowledge base">
            💡
          </button>
          <button className="action-btn" title="More options">
            ⋮
          </button>
        </div>
      </div>

      <div className="details-tabs">
        <button
          className={`tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          Conversation
        </button>
        <button
          className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Internal Notes
        </button>
        <button
          className={`tab-btn ${activeTab === 'kb' ? 'active' : ''}`}
          onClick={() => setActiveTab('kb')}
        >
          Knowledge Base
        </button>
      </div>

      <div className="details-content">
        {activeTab === 'messages' && (
          <div className="tab-pane">
            <MessageList messages={publicMessages} />
            <LiveEditIndicators />
            <MessageComposer
              onSendMessage={(content) => handleSendMessage(content, true)}
              currentUser={currentUser}
              isPublic={true}
            />
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="tab-pane">
            {privateNotes.length > 0 ? (
              <>
                <MessageList messages={privateNotes} />
                <LiveEditIndicators />
              </>
            ) : (
              <div className="empty-state">
                <p>No internal notes yet</p>
              </div>
            )}
            <MessageComposer
              onSendMessage={(content) => handleSendMessage(content, false)}
              currentUser={currentUser}
              isPublic={false}
            />
          </div>
        )}

        {activeTab === 'kb' && (
          <div className="tab-pane">
            <KnowledgeBase />
          </div>
        )}
      </div>
    </div>
  )
}

export default TicketDetails
