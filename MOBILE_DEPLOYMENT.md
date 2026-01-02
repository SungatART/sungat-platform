# Mobile App Deployment Guide

## Prerequisites

- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- Apple Developer Account (for iOS)
- Google Play Console Account (for Android)

## 1. Configuration

Ensure `app.json` has the correct bundle identifiers and version numbers.

```json
{
  "expo": {
    "name": "Sungat",
    "slug": "sungat-mobile",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.sungat.mobile",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.sungat.mobile",
      "versionCode": 1
    }
  }
}
```

## 2. Environment Variables

For production builds, do not hardcode secrets. Usage of `expo-constants` and `eas.json` is recommended.

## 3. Build for Production

### iOS

```bash
eas build --platform ios
```

### Android

```bash
eas build --platform android
```

## 4. Submission

Use `eas submit` to upload your binaries to the App Store and Play Store.

## Troubleshooting

- If build fails on missing dependencies, delete `node_modules` and run `npm install` again.
- Ensure all assets (icons, splash screens) are present in the `assets/` folder.
