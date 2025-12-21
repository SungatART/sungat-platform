# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**Sungat** is a dual-platform entertainment industry marketplace connecting talent (actors, models, directors), location providers, and production houses in Pakistan. The platform consists of:
- **Web Platform** (React + TypeScript + Vite) - Deployed to GitHub Pages
- **Mobile App** (React Native + Expo) - In development under `/sungat-mobile/`

Both applications share a **Supabase** backend (PostgreSQL, Auth, Storage).

## Common Development Commands

### Web Platform (Root Directory)

```bash
# Development server
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

### Mobile App (`/sungat-mobile/`)

```bash
# Start Expo development server
cd sungat-mobile && npm start

# Run on iOS simulator (Mac only)
cd sungat-mobile && npm run ios

# Run on Android emulator
cd sungat-mobile && npm run android

# Run in web browser
cd sungat-mobile && npm run web
```

### Testing Mobile App on Physical Device
1. Install "Expo Go" app from App Store/Play Store
2. Run `npm start` in sungat-mobile directory
3. Scan QR code with phone
4. Changes hot-reload automatically

## High-Level Architecture

### State Management & Context Providers

The app uses React Context for global state. Two primary contexts wrap the entire application:

1. **AuthContext** (`src/contexts/AuthContext.tsx`)
   - Manages Supabase authentication state
   - Provides `user`, `profile`, `signUp`, `signIn`, `signOut`
   - Profile includes role-based access: `client`, `talent`, `production_house`, `location_provider`, `admin`

2. **LanguageContext** (`src/contexts/LanguageContext.tsx`)
   - Handles multi-language support (English/Urdu)
   - Used throughout components for i18n

### Component Architecture & Routing

**Web Platform** uses a custom view-based routing system (not React Router):
- `App.tsx` contains a state-driven router with `currentView` state
- Views are switched via `setCurrentView('view-name')` passed through props
- **How to add a new page:**
  1. Create component in `src/components/`
  2. Add new case to `renderView` switch in `App.tsx`
  3. Add entry to `Header.tsx` navigation items (if applicable)

**Mobile App** uses standard **React Navigation 6+**:
- **Structure:** `RootStack` (Native Stack) wraps `MainTabs` (Bottom Tabs)
- **Authentication:** Conditional rendering `!user ? AuthStack : AppStack` in `AppNavigator.tsx`
- **Tabs:** Home, Explore, Opportunities, Messages, Profile
- **Stack Screens:** Details (Talent, Location, Production), Chat, EditProfile
- **Navigation Prop:** Use `useNavigation<NativeStackNavigationProp<RootStackParamList>>()`

### Profile System (Three Categories)

The platform has **category-specific profile editors** with distinct features:

1. **Talent Profiles** (`TalentProfileEditor.tsx`)
   - Portfolio image gallery
   - Skills, languages, experience tracking
   - Social media links (Instagram, Facebook, YouTube, website)
   - Physical attributes (height, weight)
   - Daily rate and availability

2. **Location Profiles** (`LocationProfileEditor.tsx`)
   - Location type, capacity, square footage
   - Amenities checklist (WiFi, parking, AC, green room, etc.)
   - Equipment inventory (lighting, sound, cameras, etc.)
   - Hourly/daily rates
   - Contact person details

3. **Production House Profiles** (`ProductionProfileEditor.tsx`)
   - Company branding and logo
   - Services offered (18 types: film, TV, commercial, VFX, etc.)
   - Specializations (genres: drama, comedy, documentary, etc.)
   - Past projects portfolio
   - Team size and establishment year

### Database Schema (Supabase)

**Key Tables:**
- `profiles` - Base user profile with role
- `talent_profiles` - Extended talent information
- `locations` - Location listings with amenities
- `production_houses` - Production company details
- `bookings` - Booking system for talent/locations

**Storage Buckets:**
- `portfolio` - Talent portfolio images
- `locations` - Location photos
- `productions` - Production house work samples

**RLS Policies:**
- Users can view all profiles (public read)
- Users can insert/update only their own profiles
- Storage follows folder-based user ownership

See `supabase/setup_storage.sql` for storage policies.

### Environment Variables

Required in `.env` file:
```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-anon-key>
VITE_OPENAI_API_KEY=<optional-for-ai-features>
```

**IMPORTANT:** Never commit API keys. The OpenAI key should only be used server-side (via Supabase Edge Functions), not in client code.

### Styling & Design System

- **Framework:** Tailwind CSS
- **Icons:** Lucide React (`lucide-react` package)
- **Animations:** GSAP for advanced animations, CSS transitions for basic interactions

**Color System (Category-Based):**
- Talent: Blue (#3B82F6) → Purple (#A855F7) gradient
- Locations: Green (#10B981) → Emerald (#059669) gradient
- Productions: Orange (#F97316) → Amber (#F59E0B) gradient

**Design Features:**
- Glassmorphism modals with backdrop blur
- Rounded corners (12px standard)
- Mobile-first responsive design
- Smooth hover/focus states

### AI Integration

AI features are planned/partially implemented (see `AI_INTEGRATION_PLAN.md`):
- Bio enhancement using OpenAI API
- Image tagging via Vision API (planned)
- Semantic search with pgvector (planned)

**Current Implementation:**
- AI service layer: `src/lib/ai.ts`
- Should use Supabase Edge Functions to protect API keys in production

### Mobile App Structure

Located in `/sungat-mobile/`:
- `src/navigation/` - Bottom tabs + stack navigation
- `src/screens/` - Home, Explore, Opportunities, Messages, Profile
- `src/config/` - Supabase configuration
- `src/types/` - TypeScript interfaces shared with web
- `src/theme/` - Color system matching web platform

## Development Workflows

### Adding New Features

1. **UI Components** - Add to `src/components/`
2. **Type Definitions** - Update interfaces in component files or `src/types/`
3. **Context/State** - Use existing AuthContext or LanguageContext
4. **Routing** - Add new view case in `App.tsx` renderView()
5. **Database Changes** - Add migrations to `supabase/migrations/`

### Working with Supabase

- Client initialized in `src/lib/supabase.ts`
- Auth methods available via `useAuth()` hook
- Database types defined in `Database` type in `supabase.ts`
- All queries should respect Row Level Security policies

### Image Uploads

- Use Supabase Storage buckets
- Folder structure: `bucket-name/user-id/filename`
- RLS policies enforce user-based ownership
- Preview URLs: `supabase.storage.from('bucket').getPublicUrl('path')`

### Deployment

**Web Platform:**
- Deployed via GitHub Pages (automated with `npm run deploy`)
- Base URL: `/sungat-platform/` (configured in `vite.config.ts`)
- Build outputs to `/dist/`

**Mobile App:**
- Development via Expo Go
- Production: Build with EAS Build for App Store/Play Store (future)

## Important Conventions

### Component Structure
- Functional components with TypeScript
- Props interfaces defined at top of each file
- Use destructuring for props
- Export component as default at end of file

### State Management
- Use `useState` for local component state
- Use Context for global state (auth, language)
- Avoid prop drilling - use context or composition

### Database Queries
- Always handle loading and error states
- Use `maybeSingle()` when expecting 0-1 results
- Use `select('*')` or specific columns, not default
- Respect RLS by checking user session before mutations

### File Naming
- Components: PascalCase (e.g., `TalentPage.tsx`)
- Utils/libs: camelCase (e.g., `supabase.ts`)
- Types: PascalCase interfaces (e.g., `interface Profile`)

## Testing Notes

- No test framework currently set up
- Manual testing required for all features
- Test authentication flows with real Supabase instance
- Test mobile app on both iOS and Android if possible

## Code Quality & Standards

- **Linting:** ESLint with `typescript-eslint`, `react-hooks`, and `react-refresh` plugins.
- **Type Safety:** Strict TypeScript mode enabled.
- **Supabase Types:** Use the `Database` type imported from `src/lib/supabase.ts`.
  - When querying, use `.returns<Database['public']['Tables']['tableName']['Row'][]>()` if inference fails.

## Troubleshooting

- **Deployment Issues:** If the build fails or behaves oddly in production, ensure `VITE_OPENAI_API_KEY` is NOT used in client-side code without proper guards or proxying.
- **Mobile Auth:** If login persists or fails unexpectedly, check `AuthContext` state sync in `AppNavigator.tsx` - it controls the root navigator switch.
- **Assets:** Ensure images are in `public/` for web and `assets/` for mobile.

## Documentation References

Key documentation files in repo:
- `PLATFORM_OVERVIEW.md` - Complete ecosystem overview
- `QUICK_START.md` - Component usage guide
- `IMPLEMENTATION_GUIDE.md` - Database setup and RLS policies
- `CATEGORY_UX_SYSTEM.md` - Profile system design details
- `AI_INTEGRATION_PLAN.md` - Planned AI features

External docs:
- Vite: https://vitejs.dev/
- React: https://react.dev/
- Supabase: https://supabase.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Expo: https://docs.expo.dev/
- React Navigation: https://reactnavigation.org/

## Security Considerations

- Never expose API keys in client-side code
- All environment variables must use `VITE_` prefix for Vite
- Supabase RLS policies are the primary security layer
- Use Supabase Edge Functions for sensitive operations
- Validate user permissions before database mutations
- Storage policies prevent unauthorized file access
