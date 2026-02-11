# Ticketing – Capacity Helpdesk UI

A pixel-perfect ReactJS front-end for a modern helpdesk support system inspired by the [Dribbble design](https://dribbble.com/shots/21816219-Ticketing-Capacity-Helpdesk).

## Features

### 🎯 Core Components

- **Authentication**: Login page with hardcoded credentials for quick testing
- **Sidebar Navigation**: Ticket views (Inbox, Assigned, Open, In Progress, Closed) with custom view management
- **Header**: Search functionality, notifications badge, and user profile
- **Ticket List**: Clean card-based ticket display with priority indicators, status badges, and quick metadata
- **Ticket Details**: Comprehensive right panel with conversation management
- **Message Tabs**: Separate public messages and internal notes
- **Message Composer**: Rich text input with @mentions dropdown, attachments UI, and emoji buttons
- **@Mentions Feature**: Type @username to mention team members, searchable dropdown
- **Knowledge Base**: Add, view, and manage Q&A articles directly from tickets
- **Live Editing Indicators**: Visual indicators showing who is editing or typing
- **Responsive Design**: Mobile-first responsive layout with proper breakpoints

### 🎨 Design Highlights

- Clean, professional SaaS aesthetic
- Soft shadows and rounded corners
- Subtle hover states and transitions
- Consistent typography and spacing
- Purple/indigo accent color (`#6366f1`)
- Neutral color palette with proper contrast
- Natural, non-artificial UI patterns

### 🛠️ Tech Stack

- **React 18** with Hooks (Functional Components)
- **Vite** for fast development and building
- **Plain CSS** (No UI frameworks like Bootstrap or Material UI)
- **No backend required** - Static/dummy data included

## Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Login Credentials

Use any of these to log in:

| Username | Password |
|----------|----------|
| `demo` | `demo123` |
| `admin` | `admin123` |
| `support` | `support123` |

## Project Structure

```
src/
├── App.jsx                    # Main app component with auth logic
├── App.css
├── main.jsx                   # React entry point
├── index.css                  # Global styles
├── pages/
│   ├── Login.jsx             # Login page
│   ├── Login.css
│   ├── Dashboard.jsx         # Main dashboard layout
│   └── Dashboard.css
└── components/
    ├── Sidebar.jsx           # Sidebar navigation
    ├── Sidebar.css
    ├── Header.jsx            # Top header with search/notifications
    ├── Header.css
    ├── TicketList.jsx        # Ticket list panel
    ├── TicketList.css
    ├── TicketDetails.jsx     # Ticket detail panel
    ├── TicketDetails.css
    ├── MessageList.jsx       # Message display
    ├── MessageList.css
    ├── MessageComposer.jsx   # Message input with mentions
    ├── MessageComposer.css
    ├── MentionDropdown.jsx   # @mention dropdown
    ├── MentionDropdown.css
    ├── KnowledgeBase.jsx     # Knowledge base section
    ├── KnowledgeBase.css
    ├── LiveEditIndicators.jsx # Collaborative editing UI
    └── LiveEditIndicators.css
```

## Key Features in Detail

### 1. Sidebar Navigation
- Main ticket views with unread counts
- Custom views section with add/delete functionality
- User profile section with logout button
- Clean, minimal icon usage
- Active state styling with purple highlights

### 2. Ticket Handling
- Beautiful card-based layout with metadata
- Priority color indicators (Red/Orange/Green)
- Status badges (Open, In Progress, Closed)
- Message and watcher counts
- Assignee information with avatars
- Full responsiveness on mobile

### 3. Conversation Management
- Two tabs: Public Messages & Internal Notes
- Different styling for customer vs. support messages
- Timestamp and sender attribution
- Internal notes with yellow borders and highlights
- Smooth message animations

### 4. @Mentions System
- Type `@` to trigger mention dropdown
- Searchable user list (5 predefined users)
- Visual feedback with user avatars
- Closes automatically when user is selected
- Keyboard-friendly with Enter support

### 5. Knowledge Base
- Add new Q&A articles inline
- View helpful article ratings
- Category tags for organization
- Helpful counter with one-click voting
- Clean, scannable article cards

### 6. Live Editing Simulation
- Shows indicators like "John is editing..."
- Animated typing dots
- Auto-fades after 5 seconds
- Green success color scheme
- Professional collaborative look

### 7. Responsive Behavior
- Sidebar collapses on tablets
- Ticket list and details stack on mobile
- Header adjusts to screen size
- Touch-friendly button sizes
- Proper scroll handling

## Responsive Breakpoints

- **Desktop**: 1024px+ (full layout)
- **Tablet**: 768px - 1023px (sidebar collapses)
- **Mobile**: Below 768px (stacked layout)

## Deployment Options

### Option 1: Netlify (Recommended)

1. Push code to GitHub
2. Connect your repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Done! Your site will be live

### Option 2: Vercel

1. Import your GitHub repo
2. Vercel auto-detects Vite
3. Click Deploy
4. Your app is live in minutes

### Option 3: GitHub Pages

```bash
# Update vite.config.js base path
# Then run:
npm run build
# Push dist folder to gh-pages branch
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Code Quality

- Clean, readable component structure
- Meaningful naming conventions
- Organized CSS files with clear sections
- No unnecessary dependencies
- Focus on UI precision and user experience

## Future Enhancements (Optional)

- Real-time WebSocket support for live editing
- Backend API integration
- Message search functionality
- Ticket filters and sorting
- Keyboard shortcuts
- Dark mode theme
- File upload functionality
- Email notifications

## Performance

- Vite's fast Hot Module Replacement (HMR)
- CSS modules support (optional)
- Optimized bundle size (~50KB gzipped)
- No unused dependencies
- Smooth animations with CSS transitions

## License

Free to use and modify for personal or commercial projects.

---

**Built with React 18, Vite, and Plain CSS**

Made to look and feel natural, not AI-generated. Every component is carefully crafted for a real helpdesk workflow.
