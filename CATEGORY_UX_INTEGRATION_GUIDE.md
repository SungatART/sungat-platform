# Category UX System - Quick Integration Guide

## 🚀 **Getting Started**

This guide shows you how to integrate the Category UX System into your existing Sungat platform.

---

## 📦 **What's Included**

### **Core Components**

1. `CategoryUXManager.tsx` - Main routing component
2. `CategoryBadge.tsx` - Visual indicators
3. `ProfileCompletionTracker.tsx` - Progress tracking

### **Existing Components** (Enhanced)

1. `TalentProfileEditor.tsx` - Already exists ✅
2. `LocationProfileEditor.tsx` - Already exists ✅
3. `ProductionProfileEditor.tsx` - Already exists ✅

---

## 🔧 **Integration Steps**

### **Step 1: Add to Dashboard**

```tsx
// src/components/Dashboard.tsx

import { useState } from "react";
import { CategoryUXManager } from "./CategoryUXManager";
import { ProfileCompletionTracker } from "./ProfileCompletionTracker";
import { CategoryBadge } from "./CategoryBadge";
import { useAuth } from "../contexts/AuthContext";

function Dashboard() {
  const { profile } = useAuth();
  const [showProfileEditor, setShowProfileEditor] = useState(false);

  // Detect category from user role
  const category = profile?.role?.toLowerCase().includes("location")
    ? "location"
    : profile?.role?.toLowerCase().includes("production")
    ? "production"
    : "talent";

  return (
    <div className="dashboard">
      {/* User Header with Category Badge */}
      <div className="flex items-center gap-3">
        <h1>Welcome back, {profile?.full_name}!</h1>
        <CategoryBadge category={category} size="sm" variant="glass" />
      </div>

      {/* Profile Completion Widget */}
      <div className="mt-6">
        <ProfileCompletionTracker
          category={category}
          onEditProfile={() => setShowProfileEditor(true)}
        />
      </div>

      {/* Profile Editor Modal */}
      {showProfileEditor && (
        <CategoryUXManager
          category={category}
          onSave={() => {
            setShowProfileEditor(false);
            // Refresh profile data
          }}
          onClose={() => setShowProfileEditor(false)}
        />
      )}
    </div>
  );
}
```

---

### **Step 2: Add to User Profile Page**

```tsx
// src/pages/ProfilePage.tsx

import { CategoryIcon } from "./components/CategoryBadge";
import { ProfileCompletionTracker } from "./components/ProfileCompletionTracker";

function ProfilePage() {
  const { profile } = useAuth();
  const category = detectCategory(profile.role);

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <CategoryIcon category={category} size="xl" variant="solid" />
        <div>
          <h1>{profile.full_name}</h1>
          <p>{getCategoryLabel(category)}</p>
        </div>
      </div>

      {/* Completion Tracker */}
      <ProfileCompletionTracker
        category={category}
        onEditProfile={() => setShowEditor(true)}
      />
    </div>
  );
}
```

---

### **Step 3: Add to Search Results**

```tsx
// src/components/SearchResults.tsx

import { CategoryBadge } from "./components/CategoryBadge";

function SearchResultCard({ result }) {
  return (
    <div className="result-card">
      <div className="flex items-center justify-between">
        <h3>{result.name}</h3>
        <CategoryBadge category={result.category} size="sm" variant="outline" />
      </div>
      <p>{result.description}</p>
    </div>
  );
}
```

---

### **Step 4: Add to Onboarding**

```tsx
// src/components/OnboardingWizard.tsx

import { CategoryUXManager } from "./components/CategoryUXManager";

function OnboardingWizard() {
  const [step, setStep] = useState("category-selection");

  if (step === "category-selection") {
    return (
      <CategoryUXManager
        allowCategorySelection={true}
        onSave={() => {
          setStep("complete");
          // Continue onboarding
        }}
      />
    );
  }

  // ... rest of onboarding
}
```

---

## 🎨 **Styling Utilities**

### **Get Category Colors**

```tsx
import {
  getCategoryGradient,
  getCategoryColor,
  getCategoryTextClass,
  getCategoryBorderClass,
} from "./components/CategoryBadge";

// Use in your components
const MyComponent = ({ category }) => {
  return (
    <div className={`border ${getCategoryBorderClass(category)}`}>
      <h2 className={getCategoryTextClass(category)}>Title</h2>
      <div className={`bg-gradient-to-r ${getCategoryGradient(category)}`}>
        Gradient Background
      </div>
    </div>
  );
};
```

---

## 🔄 **Category Detection Helper**

```tsx
// src/utils/categoryHelpers.ts

import { CategoryType } from "./components/CategoryUXManager";

export const detectCategoryFromRole = (role: string): CategoryType => {
  const roleLower = role.toLowerCase();

  if (roleLower.includes("location") || roleLower.includes("venue")) {
    return "location";
  }

  if (
    roleLower.includes("production") ||
    roleLower.includes("producer") ||
    roleLower.includes("house")
  ) {
    return "production";
  }

  return "talent";
};

export const getCategoryLabel = (category: CategoryType): string => {
  switch (category) {
    case "talent":
      return "Talent Profile";
    case "location":
      return "Location Profile";
    case "production":
      return "Production House Profile";
  }
};
```

---

## 📱 **Responsive Usage**

### **Desktop**

```tsx
// Full tracker with all details
<ProfileCompletionTracker category={category} compact={false} />
```

### **Mobile**

```tsx
// Compact version for mobile
<ProfileCompletionTracker category={category} compact={true} />
```

---

## 🎯 **Common Use Cases**

### **1. User Card with Category Badge**

```tsx
function UserCard({ user }) {
  return (
    <div className="card">
      <div className="flex items-center gap-3">
        <img src={user.avatar} className="w-12 h-12 rounded-full" />
        <div className="flex-1">
          <h4>{user.name}</h4>
          <p className="text-sm text-gray-500">{user.bio}</p>
        </div>
        <CategoryBadge category={user.category} size="sm" variant="glass" />
      </div>
    </div>
  );
}
```

### **2. Profile Completion in Sidebar**

```tsx
function Sidebar() {
  const { profile } = useAuth();
  const category = detectCategory(profile.role);

  return (
    <aside className="sidebar">
      <ProfileCompletionTracker
        category={category}
        compact={true}
        onEditProfile={() => navigate("/profile/edit")}
      />
    </aside>
  );
}
```

### **3. Category Filter in Search**

```tsx
function SearchFilters() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(
    null
  );

  return (
    <div className="filters">
      <h4>Filter by Category</h4>
      <div className="flex gap-2">
        {["talent", "location", "production"].map((cat) => (
          <CategoryBadge
            key={cat}
            category={cat as CategoryType}
            size="sm"
            variant={selectedCategory === cat ? "solid" : "outline"}
            onClick={() => setSelectedCategory(cat as CategoryType)}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## ⚡ **Performance Tips**

1. **Lazy Load Profile Editors**

```tsx
import { lazy, Suspense } from "react";

const CategoryUXManager = lazy(() => import("./components/CategoryUXManager"));

// Use with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <CategoryUXManager {...props} />
</Suspense>;
```

2. **Memoize Category Detection**

```tsx
import { useMemo } from "react";

const category = useMemo(
  () => detectCategoryFromRole(profile.role),
  [profile.role]
);
```

3. **Cache Completion Status**

```tsx
// Use React Query or SWR
const { data: completionStatus } = useQuery(
  ["profile-completion", category],
  () => fetchCompletionStatus(category)
);
```

---

## 🐛 **Troubleshooting**

### **Issue: Category not detected**

```tsx
// Ensure user has a role set
if (!profile?.role) {
  // Show category selector
  return <CategoryUXManager allowCategorySelection={true} />;
}
```

### **Issue: Completion tracker not updating**

```tsx
// Force refresh after profile save
const [refreshKey, setRefreshKey] = useState(0);

<ProfileCompletionTracker key={refreshKey} category={category} />;

// After save:
setRefreshKey((prev) => prev + 1);
```

---

## ✅ **Checklist**

- [ ] Add CategoryUXManager to Dashboard
- [ ] Add ProfileCompletionTracker to user profile
- [ ] Add CategoryBadge to search results
- [ ] Add category detection helper
- [ ] Test all three categories
- [ ] Test mobile responsiveness
- [ ] Test profile completion tracking
- [ ] Test category selection flow

---

## 📚 **Next Steps**

1. **Integrate into existing pages**
2. **Test with real user data**
3. **Gather user feedback**
4. **Iterate on completion metrics**
5. **Add analytics tracking**

---

**Ready to integrate!** 🚀

For detailed documentation, see `CATEGORY_UX_IMPLEMENTATION.md`
