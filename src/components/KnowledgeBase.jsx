import { useState } from 'react'
import './KnowledgeBase.css'

function KnowledgeBase() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      question: 'How to reset password?',
      answer: 'Users can reset their password by clicking "Forgot Password" on the login page. They will receive an email with a reset link valid for 24 hours.',
      category: 'Account',
      helpful: 24,
    },
    {
      id: 2,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers. All transactions are processed securely through our payment gateway.',
      category: 'Billing',
      helpful: 18,
    },
    {
      id: 3,
      question: 'How can I export my data?',
      answer: 'Navigate to Settings > Data Export and choose your preferred format. Exports are sent to your registered email within 24 hours.',
      category: 'Data',
      helpful: 12,
    },
  ])

  const [showNewArticle, setShowNewArticle] = useState(false)
  const [newQuestion, setNewQuestion] = useState('')
  const [newAnswer, setNewAnswer] = useState('')

  const handleAddArticle = () => {
    if (newQuestion.trim() && newAnswer.trim()) {
      const article = {
        id: articles.length + 1,
        question: newQuestion,
        answer: newAnswer,
        category: 'General',
        helpful: 0,
      }
      setArticles([...articles, article])
      setNewQuestion('')
      setNewAnswer('')
      setShowNewArticle(false)
    }
  }

  const handleLike = (id) => {
    setArticles(articles.map(article =>
      article.id === id ? { ...article, helpful: article.helpful + 1 } : article
    ))
  }

  return (
    <div className="knowledge-base">
      <div className="kb-header">
        <h3>Knowledge Base</h3>
        <button
          className="kb-add-btn"
          onClick={() => setShowNewArticle(!showNewArticle)}
        >
          + Add Article
        </button>
      </div>

      {showNewArticle && (
        <div className="new-article-form">
          <input
            type="text"
            className="article-input"
            placeholder="Question title..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
          />
          <textarea
            className="article-textarea"
            placeholder="Answer..."
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            rows="4"
          />
          <div className="form-actions">
            <button
              className="action-save"
              onClick={handleAddArticle}
              disabled={!newQuestion.trim() || !newAnswer.trim()}
            >
              Save Article
            </button>
            <button
              className="action-cancel"
              onClick={() => {
                setShowNewArticle(false)
                setNewQuestion('')
                setNewAnswer('')
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="articles-list">
        {articles.length > 0 ? (
          articles.map(article => (
            <div key={article.id} className="article-card">
              <div className="article-header">
                <h4 className="article-question">{article.question}</h4>
                <span className="article-category">{article.category}</span>
              </div>
              <p className="article-answer">{article.answer}</p>
              <div className="article-footer">
                <button
                  className="helpful-btn"
                  onClick={() => handleLike(article.id)}
                >
                  👍 {article.helpful}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-kb">
            <p>No articles yet</p>
          </div>
        )}
      </div>

      <div className="kb-info">
        <p>💡 Add helpful Q&A here to assist team members and customers</p>
      </div>
    </div>
  )
}

export default KnowledgeBase
