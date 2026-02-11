import { useState, useRef } from 'react'
import MentionDropdown from './MentionDropdown'
import './MessageComposer.css'

function MessageComposer({ onSendMessage, currentUser, isPublic }) {
  const [content, setContent] = useState('')
  const [showMentions, setShowMentions] = useState(false)
  const [mentionSearch, setMentionSearch] = useState('')
  const textareaRef = useRef(null)

  const mentionUsers = [
    { id: 1, name: 'Sarah Johnson', avatar: '👩' },
    { id: 2, name: 'Alex Chen', avatar: '👨' },
    { id: 3, name: 'Priya Patel', avatar: '🧑' },
    { id: 4, name: 'James Wilson', avatar: '👨' },
    { id: 5, name: 'Emma Davis', avatar: '👩' },
  ]

  const handleInputChange = (e) => {
    const value = e.target.value
    setContent(value)

    // Check for @ mentions
    const lastWord = value.split(/\s/).pop()
    if (lastWord.startsWith('@')) {
      setMentionSearch(lastWord.slice(1))
      setShowMentions(true)
    } else {
      setShowMentions(false)
      setMentionSearch('')
    }
  }

  const handleMentionSelect = (userName) => {
    const lastAtIndex = content.lastIndexOf('@')
    const beforeMention = content.substring(0, lastAtIndex)
    setContent(`${beforeMention}@${userName} `)
    setShowMentions(false)
    textareaRef.current?.focus()
  }

  const handleSend = () => {
    if (content.trim()) {
      onSendMessage(content)
      setContent('')
      setShowMentions(false)
    }
  }

  const handleKeyDown = (e) => {
    // Send on Ctrl+Enter or Cmd+Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSend()
    }
  }

  const filteredUsers = mentionUsers.filter(user =>
    user.name.toLowerCase().includes(mentionSearch.toLowerCase())
  )

  return (
    <div className="message-composer">
      <div className="composer-wrapper">
        <div className="composer-input-section">
          <div className="input-label">
            {isPublic ? '📤 Public message' : '🔒 Internal note'}
          </div>

          <div className="textarea-wrapper">
            <textarea
              ref={textareaRef}
              className="composer-textarea"
              placeholder={isPublic
                ? "Reply to customer... Type @ to mention team members"
                : "Add internal note... Type @ to mention team members"
              }
              value={content}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
            />

            {showMentions && filteredUsers.length > 0 && (
              <MentionDropdown
                users={filteredUsers}
                onSelect={handleMentionSelect}
                search={mentionSearch}
              />
            )}
          </div>

          <div className="composer-footer">
            <div className="composer-actions">
              <button className="composer-btn attachment-btn" title="Attach file">
                📎
              </button>
              <button className="composer-btn emoji-btn" title="Add emoji">
                😊
              </button>
            </div>

            <button
              className="send-btn"
              onClick={handleSend}
              disabled={!content.trim()}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessageComposer
