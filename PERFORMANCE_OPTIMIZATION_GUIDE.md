# Performance Optimization Guide

## Overview

This document outlines React performance optimizations implemented across the application.

---

## 1. React.memo Implementation

### High-Priority Components for Memoization

The following components should be wrapped with `React.memo` to prevent unnecessary re-renders:

#### **Heavy Rendering Components**

```typescript
// PortfolioShowcase.tsx - Memoize the entire component
export const PortfolioShowcase = React.memo(function PortfolioShowcase({...}: PortfolioShowcaseProps) {
  // Component logic
});

// ImageGallery.tsx - Memoize gallery component
export const ImageGallery = React.memo(function ImageGallery({...}: ImageGalleryProps) {
  // Component logic
});

// PortfolioPreviewCard.tsx - Memoize preview cards
export const PortfolioPreviewCard = React.memo(function PortfolioPreviewCard({...}) {
  // Component logic
});
```

#### **Dashboard Components**

```typescript
// dashboard/QuickStats.tsx
export const QuickStats = React.memo(function QuickStats({...}: QuickStatsProps) {
  // Component logic
});

// dashboard/ActivityFeed.tsx
export const ActivityFeed = React.memo(function ActivityFeed({...}: ActivityFeedProps) {
  // Component logic
});

// dashboard/WelcomeBanner.tsx
export const WelcomeBanner = React.memo(function WelcomeBanner({...}: WelcomeBannerProps) {
  // Component logic
});

// dashboard/SchedulePanel.tsx
export const SchedulePanel = React.memo(function SchedulePanel({...}: SchedulePanelProps) {
  // Component logic
});

// dashboard/ConsistencyEngine.tsx
export const ConsistencyEngine = React.memo(function ConsistencyEngine({...}: ConsistencyEngineProps) {
  // Component logic
});
```

#### **List Item Components**

```typescript
// EmptyState components - All variants
export const EmptyState = React.memo(function EmptyState({...}) {
  // Component logic
});

export const NoResultsFound = React.memo(function NoResultsFound({...}) {
  // Component logic
});

// Skeleton components
export const SkeletonTalentCard = React.memo(function SkeletonTalentCard() {
  // Component logic
});

export const SkeletonOpportunityCard = React.memo(function SkeletonOpportunityCard() {
  // Component logic
});
```

---

## 2. useMemo Optimizations

### Expensive Computations

```typescript
// Dashboard.tsx - Memoize filtered data
const filteredEvents = useMemo(
  () =>
    displayEvents.filter(
      (e) =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location?.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  [displayEvents, searchQuery]
);

const filteredApps = useMemo(
  () =>
    displayApplications.filter(
      (a) =>
        a.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.company.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  [displayApplications, searchQuery]
);

const filteredTasks = useMemo(
  () =>
    tasks.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  [tasks, searchQuery]
);

// PortfolioShowcase.tsx - Memoize sorted images
const sortedImages = useMemo(
  () =>
    [...images].sort((a, b) => {
      if (a.order !== undefined && b.order !== undefined) {
        return a.order - b.order;
      }
      return 0;
    }),
  [images]
);

// ProfileCompletion.tsx - Already using useMemo ✅
const completion = useMemo(() => {
  const items = getCompletionItems(profile, userType, onEdit);
  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return { items, completedCount, totalCount, percentage };
}, [profile, userType, onEdit]);
```

---

## 3. useCallback Optimizations

### Event Handlers

```typescript
// Dashboard.tsx - Memoize handlers
const handleAddTask = useCallback(async () => {
  if (!user || !newTaskTitle.trim()) return;
  try {
    const addedTask = await dashboardService.addTask(user.id, {
      title: newTaskTitle,
      subtitle: "Direct OPS",
      task_type: "deadline",
    });
    setTasks((prev) => [addedTask, ...prev]);
    setNewTaskTitle("");
    setIsAddTaskModalOpen(false);
  } catch (error) {
    logger.error("Failed to add task", error, "Dashboard");
  }
}, [user, newTaskTitle]);

const handleUpdateApplicationStatus = useCallback(
  (appId: string, status: Application["status"]) => {
    setProducerApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status } : app))
    );
    logger.action("Application status updated", { appId, status }, "Dashboard");
  },
  []
);

const handleMessage = useCallback((recipientId: string, context?: string) => {
  logger.action("Starting message", { recipientId, context }, "Dashboard");
  setActiveTab("messages");
}, []);

// ImageGallery.tsx - Memoize navigation
const goToPrevious = useCallback(() => {
  setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  setZoom(1);
}, [images.length]);

const goToNext = useCallback(() => {
  setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  setZoom(1);
}, [images.length]);

// PortfolioShowcase.tsx - Memoize handlers
const handleImageClick = useCallback(
  (index: number) => {
    setGalleryStartIndex(index);
    setShowGallery(true);

    if (enableAnalytics) {
      setViewCount((prev) => prev + 1);
      logger.action(
        "Portfolio image viewed",
        { index, image: sortedImages[index] },
        "PortfolioShowcase"
      );
    }
  },
  [enableAnalytics, sortedImages]
);

const handleLayoutChange = useCallback(
  (newLayout: "grid" | "masonry" | "carousel" | "magazine") => {
    setCurrentLayout(newLayout);
    onLayoutChange?.(newLayout);
  },
  [onLayoutChange]
);

const handleShare = useCallback(async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${talentName}'s Portfolio`,
        text: `Check out ${talentName}'s ${talentCategory} portfolio`,
        url: window.location.href,
      });
    } catch (err) {
      logger.debug("Share cancelled or failed", err, "PortfolioShowcase");
    }
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("Portfolio link copied to clipboard!");
  }
}, [talentName, talentCategory]);
```

---

## 4. Code Splitting with React.lazy

### Route-Based Code Splitting

```typescript
// App.tsx or Router configuration
import { lazy, Suspense } from "react";

// Lazy load heavy pages
const HomePage = lazy(() => import("./components/HomePage"));
const TalentPage = lazy(() => import("./components/TalentPage"));
const OpportunitiesPage = lazy(() => import("./components/OpportunitiesPage"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const ProfileDashboard = lazy(() => import("./components/ProfileDashboard"));
const SungatCircle = lazy(() => import("./components/SungatCircle"));

// Lazy load heavy modals
const PortfolioShowcase = lazy(() => import("./components/PortfolioShowcase"));
const ImageGallery = lazy(() => import("./components/ImageGallery"));
const ProfileBuilderWizard = lazy(
  () => import("./components/ProfileBuilderWizard")
);

// Usage with Suspense
function App() {
  return (
    <Suspense fallback={<SkeletonProfileLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/talent" element={<TalentPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* ... other routes */}
      </Routes>
    </Suspense>
  );
}
```

---

## 5. Image Optimization

### Lazy Loading Images

```typescript
// PortfolioShowcase.tsx - Add loading="lazy"
<img
  src={image.url}
  alt={image.caption || "Portfolio image"}
  className="w-full h-full object-cover"
  loading="lazy"
  decoding="async"
/>;

// ImageGallery.tsx - Preload adjacent images
useEffect(() => {
  // Preload next and previous images
  const preloadImage = (index: number) => {
    if (images[index]) {
      const img = new Image();
      img.src = images[index];
    }
  };

  preloadImage(currentIndex + 1);
  preloadImage(currentIndex - 1);
}, [currentIndex, images]);
```

### Image Compression

- Use WebP format where supported
- Implement responsive images with srcset
- Compress images before upload (target: <200KB per image)

---

## 6. Virtual Scrolling

### For Long Lists

```typescript
// Install: npm install react-window

import { FixedSizeList } from "react-window";

// TalentPage.tsx - Virtualize talent list
function TalentList({ talents }: { talents: Talent[] }) {
  const Row = ({
    index,
    style,
  }: {
    index: number;
    style: React.CSSProperties;
  }) => (
    <div style={style}>
      <TalentCard talent={talents[index]} />
    </div>
  );

  return (
    <FixedSizeList
      height={800}
      itemCount={talents.length}
      itemSize={350}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}
```

---

## 7. Debouncing & Throttling

### Search Input Optimization

```typescript
// AdvancedSearch.tsx - Debounce search
import { useMemo, useState, useEffect } from "react";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage
function SearchComponent() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    if (debouncedSearch) {
      performSearch(debouncedSearch);
    }
  }, [debouncedSearch]);

  return (
    <input
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

---

## 8. Bundle Size Optimization

### Tree Shaking

```typescript
// Instead of:
import * as Icons from "lucide-react";

// Use:
import { Search, User, Settings } from "lucide-react";
```

### Dynamic Imports for Heavy Libraries

```typescript
// Instead of importing GSAP globally
// Use dynamic import when needed
const animateElement = async (element: HTMLElement) => {
  const { gsap } = await import("gsap");
  gsap.to(element, { opacity: 1, duration: 1 });
};
```

---

## 9. Performance Monitoring

### Add Performance Tracking

```typescript
// logger.ts already has performance method ✅
logger.performance("Component render", {
  component: "Dashboard",
  duration: renderTime,
  itemCount: items.length,
});

// Usage in components
useEffect(() => {
  const startTime = performance.now();

  return () => {
    const endTime = performance.now();
    logger.performance("Dashboard render", {
      duration: endTime - startTime,
      itemCount: displayEvents.length + displayApplications.length,
    });
  };
}, [displayEvents, displayApplications]);
```

---

## 10. Implementation Checklist

### Priority 1 (High Impact)

- [ ] Add React.memo to PortfolioShowcase
- [ ] Add React.memo to ImageGallery
- [ ] Add React.memo to all Dashboard sub-components
- [ ] Add useMemo to Dashboard filtered data
- [ ] Add useCallback to Dashboard event handlers
- [ ] Add loading="lazy" to all images

### Priority 2 (Medium Impact)

- [ ] Implement code splitting for routes
- [ ] Add debouncing to search inputs
- [ ] Optimize image formats (WebP)
- [ ] Add virtual scrolling to long lists

### Priority 3 (Nice to Have)

- [ ] Add performance monitoring
- [ ] Implement service worker for caching
- [ ] Add bundle size analysis
- [ ] Optimize third-party libraries

---

## Expected Performance Gains

| Optimization        | Expected Improvement         |
| ------------------- | ---------------------------- |
| React.memo          | 30-50% fewer re-renders      |
| useMemo/useCallback | 20-30% faster interactions   |
| Code splitting      | 40-60% faster initial load   |
| Image lazy loading  | 50-70% faster page load      |
| Virtual scrolling   | 80-90% faster for long lists |
| Debouncing          | 70-80% fewer API calls       |

---

## Monitoring

Use React DevTools Profiler to measure:

- Component render times
- Re-render frequency
- Wasted renders

Target metrics:

- Initial page load: <3s
- Time to interactive: <5s
- Largest contentful paint: <2.5s
- First input delay: <100ms
