# System Architecture Documentation

## High-Level Architecture

### Three-Tier Architecture
\`\`\`
┌─────────────────────────────────────────────────────┐
│                 Presentation Layer                   │
│  (React Components, UI, User Interactions)          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│             Business Logic Layer                     │
│  (Component Logic, State Management, Validation)    │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│             Data/Persistence Layer                   │
│  (localStorage, JSON Data Models)                   │
└─────────────────────────────────────────────────────┘
\`\`\`

### Component Hierarchy
\`\`\`
App (page.tsx)
├── LoginPage
│   └── LoginForm
│
└── Dashboard
    ├── Sidebar
    │   ├── NavLink
    │   └── LogoutButton
    │
    ├── SubjectsPage
    │   ├── SubjectList
    │   ├── SubjectForm
    │   └── SubjectCard
    │
    ├── DemoBookingPage
    │   ├── BookingList
    │   ├── BookingForm
    │   ├── AIRecommendationPanel
    │   └── BookingCard
    │
    ├── RoomManagementPage
    │   ├── RoomList
    │   ├── RoomCard
    │   └── RoomStatusBadge
    │
    ├── AttendancePage
    │   ├── AttendanceForm
    │   ├── StudentCheckList
    │   └── AIInsightsPanel
    │
    ├── ReportsPage
    │   ├── ReportGenerator
    │   ├── ReportDisplay
    │   └── ExportButton
    │
    └── ThemeProvider
        └── GlobalStyles
\`\`\`

## Technology Stack Details

### Frontend Framework
- **Next.js 16**: Server-side rendering, API routes, static generation
- **React 19**: Component-based UI, hooks, concurrent features
- **TypeScript**: Static typing, better DX, fewer runtime errors

### Styling
- **Tailwind CSS v4**: Utility-first, responsive design
- **shadcn/ui**: Headless, customizable components
- **CSS-in-JS**: Global styles in globals.css

### State Management
- **React Hooks**: useState, useEffect, useCallback, useMemo
- **localStorage API**: Client-side data persistence
- **Custom Hooks**: use-mobile, use-toast

### AI Integration
- **Vercel AI SDK v5+**: LLM abstraction layer
- **OpenAI GPT-4O**: Intelligent analysis engine
- **Vercel AI Gateway**: API routing and auth

### Development Tools
- **ESLint**: Code quality and consistency
- **TypeScript Compiler**: Type checking
- **PostCSS**: CSS preprocessing
- **npm/pnpm**: Package management

## Data Architecture

### Storage Strategy
\`\`\`
localStorage
├── instructor (JSON)
│   ├── id
│   ├── name
│   ├── email
│   ├── subject
│   └── isLoggedIn
│
├── subjects (JSON Array)
│   ├── [0]
│   │   ├── id
│   │   ├── name
│   │   ├── description
│   │   └── duration
│   └── [n]...
│
├── bookings (JSON Array)
│   ├── [0]
│   │   ├── id
│   │   ├── subjectId
│   │   ├── dateTime
│   │   ├── status
│   │   └── attendees
│   └── [n]...
│
├── attendance (JSON Array)
│   ├── [0]
│   │   ├── id
│   │   ├── date
│   │   ├── subjectId
│   │   └── students[]
│   └── [n]...
│
├── rooms (JSON Array)
│   ├── [0]
│   │   ├── id
│   │   ├── name
│   │   ├── capacity
│   │   └── status
│   └── [n]...
│
└── reports (JSON Array)
    ├── [0]
    │   ├── id
    │   ├── type
    │   ├── data
    │   └── timestamp
    └── [n]...
\`\`\`

### Data Models
\`\`\`typescript
// Instructor
{
  id: "INS001"
  name: "John Doe"
  email: "john@nxtwave.com"
  subject: "Python"
  experience: 5
  isLoggedIn: true
}

// Subject
{
  id: "SUB001"
  name: "Python Programming"
  description: "Learn Python basics"
  duration: 60
  createdAt: "2025-01-15T10:00:00Z"
}

// Demo Booking
{
  id: "BOOK001"
  subject: "SUB001"
  instructor: "INS001"
  dateTime: "2025-01-20T14:00:00Z"
  duration: 90
  status: "scheduled" | "completed" | "cancelled"
  attendees: 25
  notes: "Advanced concepts"
}

// Attendance
{
  id: "ATT001"
  date: "2025-01-15"
  subject: "SUB001"
  students: [
    { name: "Rajesh", present: true },
    { name: "Priya", present: false }
  ]
}

// Room
{
  id: "ROOM001"
  name: "Lab A"
  capacity: 50
  status: "available" | "occupied"
  lastUsed: "2025-01-15T16:00:00Z"
}

// Report
{
  id: "REP001"
  type: "attendance" | "booking" | "performance"
  month: "January"
  year: 2025
  data: {...}
  insights: "AI generated insights"
  createdAt: "2025-01-15T18:00:00Z"
}
\`\`\`

## API Layer Architecture

### Route Handlers
\`\`\`
app/api/
├── analyze-attendance/
│   └── route.ts
│       ├── POST /api/analyze-attendance
│       ├── Accepts: { attendance[], studentName }
│       ├── Calls: generateText() with AI prompt
│       ├── Returns: { analysis, recommendations }
│       └── Error Handling: Try-catch, 500/400 responses
│
├── generate-report/
│   └── route.ts
│       ├── POST /api/generate-report
│       ├── Accepts: { type, data, dateRange }
│       ├── Calls: generateText() for AI insights
│       ├── Returns: { report, insights, recommendations }
│       └── Error Handling: Validation + try-catch
│
└── recommend-booking/
    └── route.ts
        ├── POST /api/recommend-booking
        ├── Accepts: { subject, history[] }
        ├── Calls: generateText() with analysis prompt
        ├── Returns: { recommendation, reasoning, timing }
        └── Error Handling: Input validation, error responses
\`\`\`

### API Design Pattern
\`\`\`typescript
// Request/Response Pattern
interface Request {
  method: 'POST'
  body: {
    // Specific to each endpoint
  }
}

interface Response {
  status: 200 | 400 | 500
  body: {
    success: boolean
    data?: T
    error?: string
  }
}

// Error Handling
try {
  const result = await generateText(...)
  return Response.json({ success: true, data: result })
} catch (error) {
  return Response.json(
    { success: false, error: error.message },
    { status: 500 }
  )
}
\`\`\`

## Component Architecture

### Page Components
\`\`\`
Pages (Top-level, handle navigation)
├── LoginPage: Authentication UI
├── Dashboard: Main layout + stats
├── SubjectsPage: Subject CRUD
├── DemoBookingPage: Booking management
├── RoomManagementPage: Room tracking
├── AttendancePage: Attendance marking
└── ReportsPage: Analytics & reports
\`\`\`

### Functional Components
\`\`\`
Features (Implement specific functionality)
├── SubjectForm: Subject creation/editing
├── BookingForm: Booking creation with validation
├── StudentCheckList: Attendance marking UI
├── AIInsightsPanel: AI result display
├── ReportGenerator: Report creation logic
└── ExportButton: Data export functionality
\`\`\`

### UI Components
\`\`\`
shadcn/ui (50+ pre-built components)
├── Button: All interactive buttons
├── Card: Data display containers
├── Dialog: Modal windows
├── Input: Form inputs
├── Select: Dropdown selectors
├── Tabs: Multi-section navigation
├── Badge: Status indicators
└── ... (38 more components)
\`\`\`

## Performance Architecture

### Rendering Optimization
\`\`\`
React Performance Pipeline
├── Input Event
├── State Update (batched)
├── Component Re-render
├── Virtual DOM Diffing
├── Actual DOM Update
└── Layout/Paint
   (Optimized with: memoization, keys, lazy loading)
\`\`\`

### localStorage Optimization
\`\`\`
Data Flow Optimization
├── Read: Fast direct access
├── Write: Batched with debouncing
├── Cache: In-memory with localStorage backup
└── Cleanup: Periodic archival of old records
\`\`\`

### Network Optimization
\`\`\`
AI API Calls
├── Request: Optimized JSON payload
├── Processing: AI Gateway caching
├── Response: Streaming for large data
└── Error: Fallback to cached results
\`\`\`

## Security Architecture

### Authentication Flow
\`\`\`
Login
├── Validate input format
├── Compare with credentials
├── Create session token
├── Store in localStorage
└── Validate on each load

Protected Routes
├── Check localStorage for session
├── Validate session data
├── Allow/deny access
└── Redirect if needed
\`\`\`

### Data Protection
\`\`\`
Input → Validation → Processing → Output
  ↓        ↓           ↓          ↓
Sanitize Check Escape Render
\`\`\`

### API Security
\`\`\`
Request
├── CORS validation
├── Content-Type check
├── Input validation
├── Rate limiting
└── Response sanitization
\`\`\`

## Deployment Architecture

### Build Process
\`\`\`
Source Code
└── TypeScript Compilation
    └── React/Next.js Build
        └── CSS Processing (Tailwind)
            └── Code Splitting
                └── .next Folder
                    ├── server (API routes)
                    ├── static (build output)
                    └── package.json
\`\`\`

### Runtime Environment
\`\`\`
Vercel (Recommended)
├── Auto deployments from GitHub
├── Serverless functions (API routes)
├── Edge network (static assets)
├── Environment variables
└── Automatic HTTPS

Alternative: Any Node.js hosting
├── Docker container
├── npm run build
├── npm run start
└── PORT env variable
\`\`\`

## Scalability Considerations

### Current MVP
- localStorage: ~5MB limit per domain
- Single instructor session
- No concurrent users
- No database needed

### Phase 2 Scaling
- Database integration (Supabase/Neon)
- Multi-user with role-based access
- Real-time collaboration
- Advanced caching strategies

### Phase 3 Enterprise
- Horizontal scaling with load balancing
- Database replication
- CDN for global distribution
- Advanced analytics pipeline

---

This architecture ensures the application is maintainable, scalable, and follows industry best practices.
\`\`\`

```json file="" isHidden
