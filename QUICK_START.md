# Quick Start Guide - Using New Sungat Components

## 🚀 Getting Started

All components are ready to use! Here's how to integrate them into your app.

---

## 1. Dashboard (Main Entry Point)

### Import and Use:
```tsx
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <Dashboard 
      userType="talent" // or "producer"
      userName="John Doe"
      userAvatar="/path/to/avatar.jpg" // optional
    />
  );
}
```

**The Dashboard automatically includes:**
- Calendar
- Application Tracker
- Messaging System
- Casting Call Board

---

## 2. Calendar (Standalone)

### Import:
```tsx
import { Calendar, EventDetail } from './components/Calendar';
```

### Usage:
```tsx
const events = [
  {
    id: '1',
    title: 'Audition - Lead Role',
    date: new Date(2025, 11, 15),
    startTime: '10:00 AM',
    endTime: '11:00 AM',
    type: 'audition',
    location: 'Studio A',
    status: 'confirmed',
  },
];

<Calendar 
  events={events}
  onEventClick={(event) => console.log('Clicked:', event)}
  onDateClick={(date) => console.log('Date:', date)}
/>
```

---

## 3. Application Tracker (Standalone)

### Import:
```tsx
import { ApplicationTracker, ApplicationDetail } from './components/ApplicationTracker';
```

### Usage:
```tsx
const applications = [
  {
    id: '1',
    projectTitle: 'Midnight Dreams',
    role: 'Lead Actor',
    company: 'Dreamscape Productions',
    appliedDate: new Date(),
    status: 'shortlisted',
    deadline: new Date(2025, 11, 30),
  },
];

<ApplicationTracker 
  applications={applications}
  onViewDetails={(app) => console.log('View:', app)}
  onWithdraw={(id) => console.log('Withdraw:', id)}
/>
```

---

## 4. Messaging System (Standalone)

### Import:
```tsx
import { MessagingSystem } from './components/MessagingSystem';
```

### Usage:
```tsx
const conversations = [
  {
    id: '1',
    participantId: '101',
    participantName: 'Sarah Ahmed',
    participantRole: 'Casting Director',
    projectContext: 'Midnight Dreams',
    unreadCount: 2,
  },
];

<MessagingSystem 
  conversations={conversations}
  currentUserId="current-user-id"
  onSendMessage={(convId, message) => {
    // Send to backend
    console.log('Send:', message);
  }}
  onLoadMessages={(convId) => {
    // Load from backend
    return mockMessages;
  }}
/>
```

---

## 5. Casting Call Board (Standalone)

### Import:
```tsx
import { CastingCallBoard, CastingCallDetail } from './components/CastingCallBoard';
```

### Usage:
```tsx
const castingCalls = [
  {
    id: '1',
    title: 'Urban Legends - Web Series',
    productionCompany: 'Digital Dreams',
    projectType: 'web-series',
    roles: [
      {
        name: 'Lead Character',
        description: 'Strong female lead',
        requirements: ['Acting experience'],
        compensation: 'PKR 50,000/episode',
      },
    ],
    location: 'Lahore',
    applicationDeadline: new Date(2025, 11, 30),
    description: 'Thrilling web series',
    requirements: ['Valid CNIC'],
    postedDate: new Date(),
    status: 'open',
  },
];

<CastingCallBoard 
  castingCalls={castingCalls}
  onApply={(callId, roleIndex) => {
    console.log('Apply:', callId, roleIndex);
  }}
  onViewDetails={(call) => console.log('View:', call)}
/>
```

---

## 📝 TypeScript Interfaces

All components are fully typed. Key interfaces:

### Calendar
```typescript
interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime: string;
  type: 'audition' | 'shoot' | 'meeting' | 'availability';
  location?: string;
  participants?: string[];
  status: 'confirmed' | 'pending' | 'cancelled';
}
```

### Application
```typescript
interface Application {
  id: string;
  projectTitle: string;
  role: string;
  company: string;
  appliedDate: Date;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'accepted';
  deadline?: Date;
  nextStep?: string;
  contactPerson?: string;
  notes?: string;
}
```

### Message
```typescript
interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: Date;
  read: boolean;
  attachments?: {
    type: 'image' | 'file';
    url: string;
    name: string;
  }[];
}
```

### Casting Call
```typescript
interface CastingCall {
  id: string;
  title: string;
  productionCompany: string;
  projectType: 'film' | 'tv' | 'commercial' | 'theater' | 'web-series';
  roles: {
    name: string;
    description: string;
    requirements: string[];
    compensation?: string;
  }[];
  location: string;
  shootingDates?: { start: Date; end: Date };
  applicationDeadline: Date;
  budget?: string;
  description: string;
  requirements: string[];
  perks?: string[];
  postedDate: Date;
  applicantsCount?: number;
  status: 'open' | 'closed' | 'filled';
}
```

---

## 🔗 Integration with Existing App

### Option 1: Add to Main App Router
```tsx
// In App.tsx
import { Dashboard } from './components/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('home');
  
  if (currentView === 'dashboard') {
    return <Dashboard userType="talent" userName="User" />;
  }
  
  // ... rest of your app
}
```

### Option 2: Add as New Routes
```tsx
// If using React Router
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/calendar" element={<Calendar />} />
<Route path="/applications" element={<ApplicationTracker />} />
// etc.
```

### Option 3: Integrate into Existing Profile Page
```tsx
// In ProfilePage.tsx
import { Calendar } from './components/Calendar';
import { ApplicationTracker } from './components/ApplicationTracker';

function ProfilePage() {
  return (
    <div>
      <h1>My Profile</h1>
      <Calendar events={userEvents} />
      <ApplicationTracker applications={userApplications} />
    </div>
  );
}
```

---

## 🎨 Styling Notes

All components use:
- **Tailwind CSS** (no additional CSS files needed)
- **Lucide React** icons (already in dependencies)
- **Responsive** by default
- **Dark/Light** compatible (currently optimized for light mode)

---

## 🔧 Backend Integration Checklist

To make components fully functional:

### 1. Calendar
- [ ] Create `/api/events` endpoint
- [ ] Add event CRUD operations
- [ ] Implement calendar sync (Google/Apple)

### 2. Application Tracker
- [ ] Create `/api/applications` endpoint
- [ ] Add status update webhook
- [ ] Email notifications for status changes

### 3. Messaging
- [ ] Set up WebSocket server
- [ ] Create `/api/messages` endpoint
- [ ] Implement real-time delivery
- [ ] Add file upload for attachments

### 4. Casting Calls
- [ ] Create `/api/casting-calls` endpoint
- [ ] Add posting workflow
- [ ] Implement application submission
- [ ] Set up applicant management

### 5. Dashboard
- [ ] Aggregate data from all endpoints
- [ ] Add caching for performance
- [ ] Implement notification system

---

## 📱 Mobile Optimization

All components are mobile-ready:
- Touch-friendly tap targets
- Swipe gestures (where applicable)
- Responsive breakpoints
- Optimized for small screens

---

## ♿ Accessibility

Components include:
- Semantic HTML
- ARIA labels (where needed)
- Keyboard navigation
- Focus management
- Screen reader support

---

## 🐛 Common Issues & Solutions

### Issue: Components not rendering
**Solution:** Ensure all dependencies are installed:
```bash
npm install lucide-react
```

### Issue: TypeScript errors
**Solution:** All interfaces are exported. Import them:
```tsx
import type { CalendarEvent } from './components/Calendar';
```

### Issue: Styling not applied
**Solution:** Ensure Tailwind is configured and index.css is imported

---

## 🎯 Next Steps

1. **Test Components**: Try each component standalone
2. **Connect Backend**: Implement API endpoints
3. **Add Real Data**: Replace mock data with API calls
4. **User Testing**: Get feedback from talent and producers
5. **Iterate**: Refine based on usage patterns

---

## 📚 Additional Resources

- `IMPLEMENTATION_COMPLETE.md` - Full feature documentation
- `PLATFORM_REDESIGN_PLAN.md` - Original vision and roadmap
- Component files - Inline code comments

---

**Happy Building! 🚀**

The Sungat platform is now equipped with professional-grade tools to empower artists and streamline production workflows.
