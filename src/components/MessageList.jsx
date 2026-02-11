import './MessageList.css'

function MessageList({ messages }) {
  return (
    <div className="message-list">
      {messages.length > 0 ? (
        messages.map(message => (
          <div
            key={message.id}
            className={`message-group message-${message.type}`}
          >
            <div className="message-avatar">{message.avatar}</div>
            <div className="message-content">
              <div className="message-header">
                <span className="message-sender">{message.sender}</span>
                <span className="message-timestamp">{message.timestamp}</span>
                {!message.isPublic && <span className="message-badge">Internal</span>}
              </div>
              <p className="message-text">{message.content}</p>
            </div>
          </div>
        ))
      ) : (
        <div className="empty-messages">
          <p>No messages yet</p>
        </div>
      )}
    </div>
  )
}

export default MessageList
