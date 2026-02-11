import { useState, useEffect } from 'react'
import './LiveEditIndicators.css'

function LiveEditIndicators() {
  const [indicators, setIndicators] = useState([
    { name: 'John is editing…', avatar: '👨', type: 'editing' },
    { name: 'Anna is typing…', avatar: '👩', type: 'typing' },
  ])

  // Simulate indicators fading out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndicators([])
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  if (indicators.length === 0) return null

  return (
    <div className="live-edit-indicators">
      {indicators.map((indicator, idx) => (
        <div key={idx} className={`indicator-item indicator-${indicator.type}`}>
          <span className="indicator-avatar">{indicator.avatar}</span>
          <span className="indicator-text">{indicator.name}</span>
          <span className="indicator-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
      ))}
    </div>
  )
}

export default LiveEditIndicators
