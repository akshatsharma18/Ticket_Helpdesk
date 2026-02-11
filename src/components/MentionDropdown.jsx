import './MentionDropdown.css'

function MentionDropdown({ users, onSelect, search }) {
  return (
    <div className="mention-dropdown">
      <div className="mention-header">
        <span className="mention-title">Mention @</span>
        {search && <span className="mention-query">{search}</span>}
      </div>
      <div className="mention-list">
        {users.length > 0 ? (
          users.map(user => (
            <button
              key={user.id}
              className="mention-item"
              onClick={() => onSelect(user.name)}
            >
              <span className="mention-avatar">{user.avatar}</span>
              <span className="mention-name">{user.name}</span>
            </button>
          ))
        ) : (
          <div className="mention-empty">No users found</div>
        )}
      </div>
    </div>
  )
}

export default MentionDropdown
