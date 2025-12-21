# Sungat - Category-Specific UX Enhancement

## Overview

This document outlines the enhanced UX system with tailored experiences for each category: **Talent**, **Locations**, and **Production Houses**.

## 🎭 Talent Profile System

### Features

- **Portfolio Builder**: Upload and manage multiple portfolio images
- **Skills Management**: Add/remove skills with autocomplete suggestions
- **Language Proficiency**: Track multiple languages
- **Professional Bio**: Detailed description of experience and specializations
- **Social Media Integration**: Instagram, Facebook, YouTube, and personal website links
- **Rate Management**: Set daily rates
- **Availability Toggle**: Control booking availability
- **Physical Attributes**: Height, weight (for models/actors)
- **Experience Tracking**: Years of experience in the industry

### Talent Categories

- Actor
- Model
- Musician
- Dancer
- Voice Artist
- Cinematographer
- Director
- Editor
- Makeup Artist
- Other

### Key UX Elements

- **Visual Portfolio**: Grid-based image gallery with easy upload/remove
- **Tag-based Skills**: Visual chips for skills with quick add/remove
- **Progress Indicators**: Upload progress bars for images
- **Responsive Forms**: Mobile-optimized input fields
- **Validation**: Required fields clearly marked

---

## 📍 Location Profile System

### Features

- **Location Details**: Name, type, address, city
- **Capacity Management**: Track maximum people capacity
- **Flexible Pricing**: Hourly and daily rates
- **Amenities Checklist**: Visual selection of available facilities
- **Equipment Inventory**: Track available production equipment
- **Image Gallery**: Multiple location photos from different angles
- **Contact Management**: Dedicated contact person, phone, email
- **Space Specifications**: Square footage, outdoor space availability
- **Facility Features**: Parking, catering, special accommodations

### Location Types

- Studio
- Outdoor
- Historical Building
- Modern Office
- Residential
- Restaurant/Cafe
- Warehouse
- Beach
- Mountain
- Desert
- Farm
- Other

### Amenities Tracked

- WiFi
- Parking
- Restrooms
- Air Conditioning/Heating
- Green Room
- Makeup Room
- Changing Rooms
- Kitchen
- Power Backup
- Security
- Wheelchair Accessible
- Natural Light

### Equipment Available

- Lighting Equipment
- Sound Equipment
- Cameras
- Tripods
- Backdrops
- Props
- Furniture
- Generators

### Key UX Elements

- **Toggle Buttons**: Visual selection for amenities and equipment
- **Multi-rate System**: Separate hourly and daily pricing
- **Image Showcase**: Professional gallery for location photos
- **Facility Badges**: Visual indicators for key features
- **Contact Cards**: Organized contact information display

---

## 🎬 Production House Profile System

### Features

- **Company Branding**: Logo upload and company information
- **Service Portfolio**: Comprehensive list of production services
- **Project History**: Detailed past projects with roles and descriptions
- **Awards & Recognition**: Track industry awards and achievements
- **Team Information**: Team size and establishment year
- **Specialization Tags**: Genre and content type specializations
- **Work Gallery**: Showcase of completed projects
- **Multi-channel Contact**: Phone, email, website, office address
- **Verification Badge**: Verified production house indicator

### Services Offered

- Film Production
- TV Production
- Commercial Production
- Documentary Production
- Music Video Production
- Corporate Videos
- Event Coverage
- Animation
- Post-Production
- Editing
- Color Grading
- Sound Design
- VFX
- Motion Graphics
- Cinematography
- Direction
- Scriptwriting
- Casting

### Specializations

- Drama, Comedy, Action, Thriller, Horror, Romance
- Documentary, Reality TV, Talk Shows, News, Sports
- Fashion, Food, Travel, Technology, Education

### Key UX Elements

- **Logo Showcase**: Prominent company logo display
- **Project Timeline**: Chronological project history
- **Award Badges**: Visual recognition of achievements
- **Service Matrix**: Grid-based service selection
- **Portfolio Gallery**: Professional work showcase
- **Credibility Indicators**: Establishment year, team size, verification

---

## 🎨 Design System Integration

### Common Elements Across All Profiles

#### Visual Design

- **Glassmorphism**: Frosted glass effect for modals
- **Gradient Accents**: Category-specific color gradients
  - Talent: Blue to Purple
  - Locations: Green to Emerald
  - Productions: Orange to Amber
- **Smooth Animations**: Scale-in animations for modals
- **Hover Effects**: Interactive feedback on all buttons

#### Form Components

- **Modern Inputs**: Rounded, clean input fields with focus states
- **Visual Feedback**: Progress bars for uploads
- **Error Handling**: Clear validation messages
- **Responsive Grid**: Adaptive layouts for mobile/tablet/desktop

#### Image Management

- **Drag & Drop**: Easy image upload interface
- **Progress Tracking**: Real-time upload progress
- **Preview Grid**: Organized image gallery
- **Quick Remove**: Hover-based delete buttons

---

## 🔄 Integration Points

### Database Schema Requirements

#### Talent Profiles Table

```sql
- user_id (FK)
- category
- skills (array)
- experience_years
- age
- languages (array)
- portfolio_images (array)
- daily_rate
- available
- bio
- specializations (array)
- height, weight
- social_links (JSON)
```

#### Locations Table

```sql
- user_id (FK)
- name
- description
- address, city
- location_type
- amenities (array)
- capacity
- hourly_rate, daily_rate
- images (array)
- available
- contact_person, contact_phone, contact_email
- parking_available, catering_available
- equipment_available (array)
- square_footage
- outdoor_space
```

#### Production Houses Table

```sql
- user_id (FK)
- company_name
- description
- services_offered (array)
- past_projects (JSON array)
- website, address, city, phone, email
- logo_url
- images (array)
- team_size
- established_year
- specializations (array)
- awards (JSON array)
- verified
```

---

## 📱 Mobile Responsiveness

All profile editors are fully responsive with:

- **Adaptive Grids**: 1 column on mobile, 2-4 columns on desktop
- **Touch-Friendly**: Large tap targets for mobile users
- **Scrollable Modals**: Full-screen on mobile with smooth scrolling
- **Optimized Images**: Responsive image grids
- **Collapsible Sections**: Organized content for small screens

---

## 🚀 Usage

### Opening Profile Editors

```tsx
// Talent Profile
import { TalentProfileEditor } from "./components/TalentProfileEditor";
<TalentProfileEditor onClose={() => {}} onSave={() => {}} />;

// Location Profile
import { LocationProfileEditor } from "./components/LocationProfileEditor";
<LocationProfileEditor onClose={() => {}} onSave={() => {}} />;

// Production Profile
import { ProductionProfileEditor } from "./components/ProductionProfileEditor";
<ProductionProfileEditor onClose={() => {}} onSave={() => {}} />;
```

---

## 🎯 Future Enhancements

### Planned Features

1. **Video Portfolios**: Support for video uploads
2. **Calendar Integration**: Availability calendar for bookings
3. **Review System**: Client reviews and ratings
4. **Messaging**: Direct messaging between users
5. **Advanced Search**: Filter by specific attributes
6. **Analytics Dashboard**: Profile views and engagement metrics
7. **Package Builder**: Custom service packages
8. **Contract Templates**: Built-in booking agreements
9. **Payment Integration**: Secure payment processing
10. **Verification System**: Identity and credential verification

---

## 📊 Benefits

### For Talent

- Professional portfolio presentation
- Easy skill showcase
- Social media integration
- Rate transparency
- Availability management

### For Location Owners

- Comprehensive facility showcase
- Clear pricing structure
- Equipment inventory
- Professional image gallery
- Easy contact management

### For Production Houses

- Credibility building
- Portfolio showcase
- Service transparency
- Award recognition
- Project history tracking

---

## 🎨 Color Coding

- **Talent**: Blue (#3B82F6) to Purple (#A855F7)
- **Locations**: Green (#10B981) to Emerald (#059669)
- **Productions**: Orange (#F97316) to Amber (#F59E0B)

This color coding is consistent across:

- Profile editor accents
- Category badges
- Action buttons
- Visual indicators
