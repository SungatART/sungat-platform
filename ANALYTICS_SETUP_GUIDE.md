# Analytics Setup Guide

**Goal**: Track user behavior and make data-driven decisions

---

## 🎯 Quick Setup (15 minutes)

### Step 1: Google Analytics 4

**A. Create GA4 Property**

1. Go to [analytics.google.com](https://analytics.google.com)
2. Click "Admin" → "Create Property"
3. Name: "Sungat Platform"
4. Select timezone: Pakistan (GMT+5)
5. Click "Create"

**B. Get Measurement ID**

1. Go to "Data Streams"
2. Click "Add stream" → "Web"
3. URL: `https://sungat.com`
4. Stream name: "Sungat Website"
5. Copy the **Measurement ID** (G-XXXXXXXXXX)

**C. Add to Website**

Create `src/lib/analytics.ts`:

```typescript
// Google Analytics 4
export const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Replace with your ID

// Initialize GA
export const initGA = () => {
  if (typeof window === "undefined") return;

  // Load gtag script
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);
};

// Track page views
export const trackPageView = (url: string) => {
  if (typeof window.gtag === "undefined") return;

  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
};

// Track custom events
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window.gtag === "undefined") return;

  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Declare gtag types
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
```

**D. Initialize in App**

Update `src/App.tsx`:

```typescript
import { useEffect } from "react";
import { initGA, trackPageView } from "./lib/analytics";

function App() {
  useEffect(() => {
    // Initialize GA on mount
    initGA();
  }, []);

  useEffect(() => {
    // Track page views when view changes
    trackPageView(window.location.pathname);
  }, [currentView]);

  // ... rest of app
}
```

---

## 📊 Events to Track

### User Actions

```typescript
// Sign up
trackEvent("sign_up", "user", "email");

// Login
trackEvent("login", "user", "email");

// Profile completion
trackEvent("profile_complete", "user", undefined, completionPercentage);

// Apply to opportunity
trackEvent("apply", "opportunity", opportunityId);

// Send message
trackEvent("send_message", "messaging", recipientId);

// Upload portfolio
trackEvent("upload_portfolio", "profile", fileType);
```

### Business Events

```typescript
// View opportunity
trackEvent("view_opportunity", "engagement", opportunityId);

// Search
trackEvent("search", "discovery", searchQuery);

// Filter
trackEvent("filter", "discovery", filterType);

// Share
trackEvent("share", "social", platform);
```

---

## 🎨 Custom Dimensions

Setup in GA4 Admin → Custom Definitions:

1. **User Type** (talent, client, production_house, etc.)
2. **Profile Completion** (0-100%)
3. **Subscription Tier** (free, pro, business)
4. **Location** (city/region)

---

## 📱 Mobile App Analytics

### Setup Expo Analytics

```bash
cd sungat-mobile
npx expo install expo-firebase-analytics
```

Create `sungat-mobile/src/lib/analytics.ts`:

```typescript
import * as Analytics from "expo-firebase-analytics";

export const logEvent = async (
  name: string,
  params?: Record<string, unknown>
) => {
  try {
    await Analytics.logEvent(name, params);
  } catch (error) {
    console.error("Analytics error:", error);
  }
};

export const setUserId = async (userId: string) => {
  try {
    await Analytics.setUserId(userId);
  } catch (error) {
    console.error("Analytics error:", error);
  }
};

export const setUserProperties = async (properties: Record<string, string>) => {
  try {
    await Analytics.setUserProperties(properties);
  } catch (error) {
    console.error("Analytics error:", error);
  }
};
```

---

## 📈 Key Metrics Dashboard

### Create in GA4

**1. User Acquisition**

- New users
- Returning users
- User retention

**2. Engagement**

- Active users (DAU/MAU)
- Session duration
- Pages per session
- Bounce rate

**3. Conversions**

- Sign ups
- Profile completions
- Applications submitted
- Messages sent

**4. Revenue** (when monetization is live)

- Subscription revenue
- Transaction fees
- Average revenue per user

---

## 🔍 Mixpanel Setup (Optional - Better for Product Analytics)

### Step 1: Create Account

1. Go to [mixpanel.com](https://mixpanel.com)
2. Sign up for free plan
3. Create project: "Sungat Platform"

### Step 2: Install SDK

```bash
npm install mixpanel-browser
```

### Step 3: Initialize

Create `src/lib/mixpanel.ts`:

```typescript
import mixpanel from "mixpanel-browser";

const MIXPANEL_TOKEN = "YOUR_TOKEN_HERE";

export const initMixpanel = () => {
  mixpanel.init(MIXPANEL_TOKEN, {
    debug: process.env.NODE_ENV === "development",
    track_pageview: true,
    persistence: "localStorage",
  });
};

export const trackMixpanelEvent = (
  eventName: string,
  properties?: Record<string, unknown>
) => {
  mixpanel.track(eventName, properties);
};

export const identifyUser = (
  userId: string,
  traits?: Record<string, unknown>
) => {
  mixpanel.identify(userId);
  if (traits) {
    mixpanel.people.set(traits);
  }
};
```

---

## 🎯 Conversion Funnels to Track

### 1. Sign Up Funnel

1. Visit homepage
2. Click "Sign Up"
3. Fill form
4. Verify email
5. Complete profile

**Goal**: >60% completion rate

### 2. Application Funnel

1. Browse opportunities
2. View opportunity details
3. Click "Apply"
4. Submit application

**Goal**: >40% conversion

### 3. Messaging Funnel

1. View profile
2. Click "Message"
3. Send first message
4. Get response

**Goal**: >50% response rate

---

## 📊 Weekly Reports

### Automated Email Reports

Setup in GA4:

1. Go to "Library" → "Create new report"
2. Add metrics:
   - Weekly active users
   - New sign ups
   - Applications submitted
   - Revenue (when live)
3. Schedule email: Every Monday 9 AM

---

## 🚨 Alerts to Setup

### Critical Alerts

1. **Error rate spike** (>5%)
2. **Conversion drop** (>20% decrease)
3. **Traffic spike** (>200% increase)
4. **Page load time** (>5 seconds)

---

## ✅ Implementation Checklist

- [ ] Create GA4 property
- [ ] Get Measurement ID
- [ ] Add analytics.ts file
- [ ] Initialize in App.tsx
- [ ] Track page views
- [ ] Track key events
- [ ] Setup custom dimensions
- [ ] Create dashboard
- [ ] Setup alerts
- [ ] Test in development
- [ ] Deploy to production
- [ ] Monitor for 1 week
- [ ] Review and optimize

---

## 📝 Privacy & Compliance

### GDPR Compliance

- [ ] Add cookie consent banner
- [ ] Update privacy policy
- [ ] Allow opt-out
- [ ] Anonymize IP addresses

### Cookie Consent

Create `src/components/CookieConsent.tsx`:

```typescript
import { useState, useEffect } from "react";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
    // Initialize analytics
    initGA();
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white p-4 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <p className="text-sm">
          We use cookies to improve your experience. By using our site, you
          agree to our use of cookies.
        </p>
        <div className="flex gap-2">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm hover:underline"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 bg-white text-black rounded text-sm font-semibold"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 🎓 Resources

- [GA4 Documentation](https://support.google.com/analytics/answer/10089681)
- [Mixpanel Guide](https://docs.mixpanel.com/)
- [Analytics Best Practices](https://web.dev/vitals/)

---

**Next Steps**: After 1 week of data collection, review metrics and optimize based on insights.

**Last Updated**: December 21, 2024
