# Sungat Mobile App

The official mobile application for the Sungat Film & TV Platform.

## Features

- 🎬 **Browse Talent**: Discover actors, directors, models, and crew members
- 📍 **Find Locations**: Search for filming locations and studios
- 🏢 **Production Companies**: Connect with production houses and agencies
- 💼 **Casting Calls**: Browse and apply for opportunities
- 💬 **Messaging**: Direct communication with industry professionals
- 👤 **Profile Management**: Showcase your portfolio and skills

## Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for routing
- **Supabase** for backend (shared with web platform)
- **Expo Vector Icons** for UI icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## Project Structure

```
sungat-mobile/
├── src/
│   ├── config/          # Configuration files (Supabase, etc.)
│   ├── navigation/      # Navigation setup
│   ├── screens/         # All app screens
│   ├── types/           # TypeScript type definitions
│   └── components/      # Reusable components (coming soon)
├── assets/              # Images, fonts, etc.
├── App.tsx              # Main app entry point
└── app.json             # Expo configuration
```

## Screens

### Main Tabs

- **Home**: Dashboard with featured content and quick actions
- **Explore**: Browse and search talent, locations, and productions
- **Opportunities**: View casting calls and job listings
- **Messages**: Chat with connections
- **Profile**: Manage your account and settings

### Detail Screens

- Talent Profile
- Location Details
- Production Company Details
- Casting Call Details
- Chat/Messaging

## Development Status

✅ Core navigation structure
✅ Main tab screens
✅ Basic UI/UX design
🚧 Supabase integration (needs configuration)
🚧 Authentication flow
🚧 Real-time messaging
🚧 Image upload functionality
🚧 Advanced filtering and search

## Next Steps

1. Configure Supabase credentials in `src/config/supabase.ts`
2. Implement authentication flow
3. Connect to real backend data
4. Add image upload functionality
5. Implement real-time messaging
6. Add push notifications
7. Build and test on physical devices

## Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## License

Proprietary - Sungat Platform 2025
