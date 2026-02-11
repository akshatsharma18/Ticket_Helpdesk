import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import TicketList from '../components/TicketList'
import TicketDetails from '../components/TicketDetails'
import './Dashboard.css'

function Dashboard({ currentUser, onLogout }) {
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const tickets = [
    {
      id: 'TKT-001',
      subject: 'Payment gateway integration failing',
      status: 'Open',
      priority: 'High',
      assignedTo: 'Sarah Johnson',
      assignedAvatar: '👩',
      timestamp: '2 hours ago',
      snippet: 'The payment API is returning 500 errors when trying to process...',
      messages: 8,
      watchers: ['Sarah Johnson', 'Mike Chen'],
    },
    {
      id: 'TKT-002',
      subject: 'Unable to reset password',
      status: 'In Progress',
      priority: 'Medium',
      assignedTo: 'Alex Chen',
      assignedAvatar: '👨',
      timestamp: '4 hours ago',
      snippet: 'Customer reports password reset email is not arriving...',
      messages: 5,
      watchers: ['Alex Chen', 'Emma Davis'],
    },
    {
      id: 'TKT-003',
      subject: 'Dashboard loading too slowly',
      status: 'Open',
      priority: 'Medium',
      assignedTo: 'Priya Patel',
      assignedAvatar: '🧑',
      timestamp: '5 hours ago',
      snippet: 'Users report the main dashboard takes 8-10 seconds to load...',
      messages: 12,
      watchers: ['Priya Patel'],
    },
    {
      id: 'TKT-004',
      subject: 'Export data feature broken',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'Sarah Johnson',
      assignedAvatar: '👩',
      timestamp: '1 day ago',
      snippet: 'CSV export is generating corrupted files with missing columns...',
      messages: 15,
      watchers: ['Sarah Johnson', 'James Wilson'],
    },
    {
      id: 'TKT-005',
      subject: 'Mobile app crashes on login',
      status: 'Open',
      priority: 'Critical',
      assignedTo: 'James Wilson',
      assignedAvatar: '👨',
      timestamp: '1 day ago',
      snippet: 'iOS and Android apps are crashing immediately after opening...',
      messages: 23,
      watchers: ['James Wilson', 'Sarah Johnson', 'Alex Chen'],
    },
    {
      id: 'TKT-006',
      subject: 'Billing page shows wrong amounts',
      status: 'Closed',
      priority: 'Medium',
      assignedTo: 'Emma Davis',
      assignedAvatar: '👩',
      timestamp: '2 days ago',
      snippet: 'Fixed: Currency formatting was incorrect on billing invoices...',
      messages: 9,
      watchers: ['Emma Davis'],
    },
  ]

  if (!selectedTicket && tickets.length > 0) {
    setSelectedTicket(tickets[0])
  }

  return (
    <div className="dashboard">
      <Sidebar
        currentUser={currentUser}
        onLogout={onLogout}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="dashboard-content">
        <Header
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          currentUser={currentUser}
        />
        <div className="main-area">
          <TicketList
            tickets={tickets}
            selectedTicket={selectedTicket}
            onSelectTicket={setSelectedTicket}
          />
          {selectedTicket && (
            <TicketDetails ticket={selectedTicket} currentUser={currentUser} />
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
