// Comprehensive Mock Data for Sungat Platform Demo
// 30+ Actors, 30+ Locations, 30+ Productions

export const mockTalents = [
  // ========== ACTORS (15 entries) ==========
  {
    id: "talent-1",
    category: "actor",
    skills: [
      "Method Acting",
      "Voice Modulation",
      "Urdu Diction",
      "Horse Riding",
    ],
    experience_years: 8,
    age: 29,
    languages: ["Urdu", "English", "Punjabi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 150000,
    available: true,
    featured: true,
    user_id: "u1",
    profiles: {
      full_name: "Zain Abbas",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },
  {
    id: "talent-2",
    category: "actor",
    skills: ["Theatre", "Improv", "Comedy", "Host"],
    experience_years: 4,
    age: 26,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 60000,
    available: true,
    featured: false,
    user_id: "u2",
    profiles: {
      full_name: "Fahad Mirza",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },
  {
    id: "talent-3",
    category: "actor",
    skills: ["Action Sequences", "Martial Arts", "Stunts", "Physical Theatre"],
    experience_years: 10,
    age: 32,
    languages: ["Urdu", "English", "Pashto"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 180000,
    available: true,
    featured: true,
    user_id: "u3",
    profiles: {
      full_name: "Hamza Khan",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },
  {
    id: "talent-4",
    category: "actor",
    skills: [
      "Character Acting",
      "Period Drama",
      "Classical Dance",
      "Urdu Poetry",
    ],
    experience_years: 15,
    age: 45,
    languages: ["Urdu", "English", "Persian"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 250000,
    available: true,
    featured: true,
    user_id: "u4",
    profiles: {
      full_name: "Rashid Ali",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },
  {
    id: "talent-5",
    category: "actor",
    skills: ["TV Drama", "Romantic Lead", "Emotional Scenes"],
    experience_years: 6,
    age: 28,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 120000,
    available: true,
    featured: false,
    user_id: "u5",
    profiles: {
      full_name: "Ali Raza",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },
  {
    id: "talent-6",
    category: "actor",
    skills: ["Supporting Roles", "Character Actor", "Comedy Timing"],
    experience_years: 12,
    age: 38,
    languages: ["Urdu", "Punjabi", "Sindhi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 90000,
    available: true,
    featured: false,
    user_id: "u6",
    profiles: {
      full_name: "Tariq Mahmood",
      city: "Multan",
      avatar_url:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=100",
      role: "Actor",
    },
  },

  // ========== MODELS (10 entries) ==========
  {
    id: "talent-7",
    category: "model",
    skills: ["Runway", "Bridal", "Commercial Print", "Editorial"],
    experience_years: 5,
    age: 24,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 100000,
    available: true,
    featured: true,
    user_id: "u7",
    profiles: {
      full_name: "Amna Sheikh",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
      role: "Model",
    },
  },
  {
    id: "talent-8",
    category: "model",
    skills: ["Fashion", "Lifestyle", "Beauty", "Social Media"],
    experience_years: 3,
    age: 22,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 75000,
    available: true,
    featured: true,
    user_id: "u8",
    profiles: {
      full_name: "Sana Malik",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=100",
      role: "Model",
    },
  },
  {
    id: "talent-9",
    category: "model",
    skills: ["High Fashion", "Couture", "International Runway"],
    experience_years: 7,
    age: 26,
    languages: ["Urdu", "English", "French"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 150000,
    available: true,
    featured: true,
    user_id: "u9",
    profiles: {
      full_name: "Ayesha Khan",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=100",
      role: "Model",
    },
  },
  {
    id: "talent-10",
    category: "model",
    skills: ["Commercial", "TVC", "Print Ads", "Catalog"],
    experience_years: 4,
    age: 25,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 85000,
    available: true,
    featured: false,
    user_id: "u10",
    profiles: {
      full_name: "Zara Ahmed",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100",
      role: "Model",
    },
  },
  {
    id: "talent-11",
    category: "model",
    skills: ["Plus Size", "Body Positive", "Commercial", "Lifestyle"],
    experience_years: 6,
    age: 29,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 95000,
    available: true,
    featured: false,
    user_id: "u11",
    profiles: {
      full_name: "Hira Tareen",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=100",
      role: "Model",
    },
  },

  // ========== MUSICIANS (8 entries) ==========
  {
    id: "talent-12",
    category: "musician",
    skills: ["Classical Vocals", "Guitar", "Composition", "Sufi Rock"],
    experience_years: 12,
    age: 32,
    languages: ["Urdu", "Punjabi", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 200000,
    available: true,
    featured: true,
    user_id: "u12",
    profiles: {
      full_name: "Bilal Rocks",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=100",
      role: "Musician",
    },
  },
  {
    id: "talent-13",
    category: "musician",
    skills: ["Tabla", "Percussion", "World Music", "Fusion"],
    experience_years: 18,
    age: 42,
    languages: ["Urdu", "Punjabi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 120000,
    available: true,
    featured: false,
    user_id: "u13",
    profiles: {
      full_name: "Ustad Farhan",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=100",
      role: "Musician",
    },
  },
  {
    id: "talent-14",
    category: "musician",
    skills: ["Piano", "Keyboard", "Music Production", "Film Scoring"],
    experience_years: 10,
    age: 30,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 150000,
    available: true,
    featured: true,
    user_id: "u14",
    profiles: {
      full_name: "Asad Rauf",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&q=80&w=100",
      role: "Musician",
    },
  },
  {
    id: "talent-15",
    category: "musician",
    skills: ["Flute", "Traditional Music", "Folk", "Qawwali"],
    experience_years: 20,
    age: 48,
    languages: ["Urdu", "Punjabi", "Sindhi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 100000,
    available: true,
    featured: false,
    user_id: "u15",
    profiles: {
      full_name: "Akram Rahi",
      city: "Multan",
      avatar_url:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=100",
      role: "Musician",
    },
  },

  // ========== VOICE ARTISTS (5 entries) ==========
  {
    id: "talent-16",
    category: "voice_artist",
    skills: ["Commercial Voiceovers", "Dubbing", "Documentary Narration"],
    experience_years: 6,
    age: 35,
    languages: ["Urdu", "English", "Sindhi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 45000,
    available: true,
    featured: false,
    user_id: "u16",
    profiles: {
      full_name: "Omar Voice",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=100",
      role: "Voice Artist",
    },
  },
  {
    id: "talent-17",
    category: "voice_artist",
    skills: ["Animation", "Character Voices", "Video Game VO"],
    experience_years: 8,
    age: 31,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 55000,
    available: true,
    featured: true,
    user_id: "u17",
    profiles: {
      full_name: "Saad Voices",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
      role: "Voice Artist",
    },
  },

  // ========== CREW MEMBERS (12 entries) ==========
  {
    id: "talent-18",
    category: "crew",
    skills: ["Cinematography", "DOP", "Camera Operation", "Lighting"],
    experience_years: 14,
    age: 38,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1542909168-82c3e7fdca44?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 180000,
    available: true,
    featured: true,
    user_id: "u18",
    profiles: {
      full_name: "Kamran DOP",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1542909168-82c3e7fdca44?auto=format&fit=crop&q=80&w=100",
      role: "Cinematographer",
    },
  },
  {
    id: "talent-19",
    category: "crew",
    skills: [
      "Film Editing",
      "Color Grading",
      "DaVinci Resolve",
      "Premiere Pro",
    ],
    experience_years: 10,
    age: 32,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 120000,
    available: true,
    featured: true,
    user_id: "u19",
    profiles: {
      full_name: "Faisal Editor",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100",
      role: "Editor",
    },
  },
  {
    id: "talent-20",
    category: "crew",
    skills: ["Sound Design", "Audio Mixing", "Foley", "Music Production"],
    experience_years: 12,
    age: 35,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 100000,
    available: true,
    featured: false,
    user_id: "u20",
    profiles: {
      full_name: "Rizwan Sound",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100",
      role: "Sound Designer",
    },
  },
  {
    id: "talent-21",
    category: "crew",
    skills: ["Production Design", "Art Direction", "Set Decoration"],
    experience_years: 9,
    age: 34,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 90000,
    available: true,
    featured: false,
    user_id: "u21",
    profiles: {
      full_name: "Nadia Art",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100",
      role: "Production Designer",
    },
  },
  {
    id: "talent-22",
    category: "crew",
    skills: ["Makeup Artist", "Special FX Makeup", "Bridal", "HD Makeup"],
    experience_years: 11,
    age: 33,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 75000,
    available: true,
    featured: true,
    user_id: "u22",
    profiles: {
      full_name: "Saba Makeup",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100",
      role: "Makeup Artist",
    },
  },
  {
    id: "talent-23",
    category: "crew",
    skills: ["Costume Design", "Wardrobe Styling", "Period Costumes"],
    experience_years: 13,
    age: 40,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 85000,
    available: true,
    featured: false,
    user_id: "u23",
    profiles: {
      full_name: "Farah Costume",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100",
      role: "Costume Designer",
    },
  },
  {
    id: "talent-24",
    category: "crew",
    skills: ["Gaffer", "Lighting Technician", "Grip", "Rigging"],
    experience_years: 16,
    age: 44,
    languages: ["Urdu", "Punjabi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 70000,
    available: true,
    featured: false,
    user_id: "u24",
    profiles: {
      full_name: "Javed Gaffer",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100",
      role: "Gaffer",
    },
  },
  {
    id: "talent-25",
    category: "crew",
    skills: [
      "Assistant Director",
      "Script Supervisor",
      "Production Coordination",
    ],
    experience_years: 7,
    age: 29,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 60000,
    available: true,
    featured: false,
    user_id: "u25",
    profiles: {
      full_name: "Maha AD",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
      role: "Assistant Director",
    },
  },
  {
    id: "talent-26",
    category: "crew",
    skills: ["VFX Artist", "3D Animation", "Motion Graphics", "Compositing"],
    experience_years: 8,
    age: 30,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 110000,
    available: true,
    featured: true,
    user_id: "u26",
    profiles: {
      full_name: "Hassan VFX",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100",
      role: "VFX Artist",
    },
  },
  {
    id: "talent-27",
    category: "crew",
    skills: ["Drone Operator", "Aerial Cinematography", "FPV"],
    experience_years: 5,
    age: 27,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 95000,
    available: true,
    featured: true,
    user_id: "u27",
    profiles: {
      full_name: "Adnan Drone",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&q=80&w=100",
      role: "Drone Operator",
    },
  },
  {
    id: "talent-28",
    category: "crew",
    skills: ["Stunt Coordinator", "Fight Choreography", "Safety"],
    experience_years: 18,
    age: 46,
    languages: ["Urdu", "English", "Pashto"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 140000,
    available: true,
    featured: false,
    user_id: "u28",
    profiles: {
      full_name: "Imran Stunts",
      city: "Islamabad",
      avatar_url:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
      role: "Stunt Coordinator",
    },
  },
  {
    id: "talent-29",
    category: "crew",
    skills: ["Choreographer", "Dance Direction", "Item Numbers"],
    experience_years: 12,
    age: 36,
    languages: ["Urdu", "English", "Hindi"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 105000,
    available: true,
    featured: true,
    user_id: "u29",
    profiles: {
      full_name: "Aliya Dance",
      city: "Karachi",
      avatar_url:
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=100",
      role: "Choreographer",
    },
  },
  {
    id: "talent-30",
    category: "crew",
    skills: ["Photographer", "BTS", "Still Photography", "Portrait"],
    experience_years: 9,
    age: 31,
    languages: ["Urdu", "English"],
    portfolio_images: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    ],
    daily_rate: 80000,
    available: true,
    featured: false,
    user_id: "u30",
    profiles: {
      full_name: "Bilal Photo",
      city: "Lahore",
      avatar_url:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
      role: "Photographer",
    },
  },
];

// ========== LOCATIONS (30+ entries) ==========
export const mockLocations = [
  {
    id: "loc-1",
    name: "Khaplu Palace",
    description:
      "A 19th-century marvel in Skardu, offering breathtaking mountain backdrops and authentic Tibetan-style architecture. Ideal for period dramas and high-end fashion shoots.",
    address: "Khaplu, Ghanche District",
    city: "Skardu",
    location_type: "heritage_site",
    amenities: ["Accommodation", "Catering", "Security", "Mountain View"],
    capacity: 100,
    hourly_rate: 25000,
    daily_rate: 250000,
    images: [
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-2",
    name: "Frere Hall Gardens",
    description:
      "Iconic colonial-era building with lush gardens in the heart of Karachi. Perfect for outdoor sequences, music videos, and architectural shots.",
    address: "Fatima Jinnah Road",
    city: "Karachi",
    location_type: "public_landmark",
    amenities: ["Parking", "Public Access", "Restrooms"],
    capacity: 500,
    hourly_rate: 15000,
    daily_rate: 100000,
    images: [
      "https://images.unsplash.com/photo-1580838183020-0382594ec491?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-3",
    name: "Ancient Haveli - Walled City",
    description:
      "A preserved 19th-century Haveli with intricate woodwork and central courtyard, located in the heart of Old Lahore. Captures the true essence of Punjab.",
    address: "Delhi Gate, Walled City",
    city: "Lahore",
    location_type: "heritage_site",
    amenities: ["Changing Rooms", "Generator", "Rooftop Access"],
    capacity: 50,
    hourly_rate: 12000,
    daily_rate: 80000,
    images: [
      "https://images.unsplash.com/photo-1627814237194-d4eb61f2385c?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-4",
    name: "Seaview Modern Loft",
    description:
      "Contemporary daylight studio with panoramic views of the Arabian Sea. Minimalist white interior suitable for TVCs and interviews.",
    address: "DHA Phase 8",
    city: "Karachi",
    location_type: "studio",
    amenities: ["WiFi", "AC", "Makeup Area", "Kitchen"],
    capacity: 30,
    hourly_rate: 8000,
    daily_rate: 55000,
    images: [
      "https://images.unsplash.com/photo-1598899134739-258410d99bc9?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-5",
    name: "Neelum Valley Resort",
    description:
      "Scenic riverside location in Azad Kashmir, surrounded by dense forests and waterfalls. The ultimate spot for nature-centric cinematography.",
    address: "Karen, Neelum Valley",
    city: "Muzaffarabad",
    location_type: "resort",
    amenities: ["Catering", "Boat Access", "Cabins"],
    capacity: 150,
    hourly_rate: 10000,
    daily_rate: 90000,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-6",
    name: "Badshahi Mosque Courtyard",
    description:
      "Majestic Mughal architecture with vast marble courtyard. Perfect for historical dramas and cultural documentaries.",
    address: "Walled City",
    city: "Lahore",
    location_type: "heritage_site",
    amenities: ["Security", "Guided Tours", "Parking"],
    capacity: 1000,
    hourly_rate: 30000,
    daily_rate: 300000,
    images: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-7",
    name: "Industrial Warehouse - Korangi",
    description:
      "Raw industrial space with exposed brick, high ceilings, and natural light. Ideal for music videos, fashion shoots, and gritty urban scenes.",
    address: "Korangi Industrial Area",
    city: "Karachi",
    location_type: "studio",
    amenities: ["Parking", "Loading Dock", "Power Supply"],
    capacity: 200,
    hourly_rate: 6000,
    daily_rate: 45000,
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-8",
    name: "Faisal Mosque Plaza",
    description:
      "Modern Islamic architecture with stunning mountain backdrop. One of the largest mosques in the world.",
    address: "Shah Faisal Avenue",
    city: "Islamabad",
    location_type: "public_landmark",
    amenities: ["Parking", "Security", "Restrooms"],
    capacity: 300,
    hourly_rate: 20000,
    daily_rate: 180000,
    images: [
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-9",
    name: "Clifton Beach Sunset Point",
    description:
      "Popular beach location with golden hour views. Perfect for romantic scenes, music videos, and lifestyle shoots.",
    address: "Clifton",
    city: "Karachi",
    location_type: "outdoor",
    amenities: ["Public Access", "Parking", "Food Stalls"],
    capacity: 100,
    hourly_rate: 5000,
    daily_rate: 35000,
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-10",
    name: "Lahore Fort - Sheesh Mahal",
    description:
      "Palace of Mirrors with intricate mirror work and Mughal architecture. UNESCO World Heritage Site.",
    address: "Fort Road",
    city: "Lahore",
    location_type: "heritage_site",
    amenities: ["Guided Tours", "Security", "Museum"],
    capacity: 80,
    hourly_rate: 35000,
    daily_rate: 350000,
    images: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-11",
    name: "Margalla Hills Viewpoint",
    description:
      "Scenic hilltop location with panoramic views of Islamabad. Perfect for outdoor sequences and nature shots.",
    address: "Trail 3, Margalla Hills",
    city: "Islamabad",
    location_type: "outdoor",
    amenities: ["Hiking Trails", "Viewpoints", "Parking"],
    capacity: 50,
    hourly_rate: 4000,
    daily_rate: 30000,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-12",
    name: "Mohatta Palace Museum",
    description:
      "Pink sandstone palace with blend of Rajasthani and Mughal architecture. Stunning interiors and gardens.",
    address: "Clifton",
    city: "Karachi",
    location_type: "heritage_site",
    amenities: ["Museum", "Gardens", "AC Halls"],
    capacity: 100,
    hourly_rate: 18000,
    daily_rate: 150000,
    images: [
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-13",
    name: "Hunza Valley - Karimabad",
    description:
      "Breathtaking mountain valley with snow-capped peaks. Perfect for adventure films and travel documentaries.",
    address: "Karimabad",
    city: "Hunza",
    location_type: "outdoor",
    amenities: ["Accommodation", "Local Guides", "Trekking"],
    capacity: 30,
    hourly_rate: 8000,
    daily_rate: 70000,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-14",
    name: "Rooftop Garden - Gulberg",
    description:
      "Urban rooftop with greenery and city skyline views. Modern setting for commercials and lifestyle content.",
    address: "Main Boulevard, Gulberg",
    city: "Lahore",
    location_type: "rooftop",
    amenities: ["WiFi", "Seating", "Lighting", "Elevator"],
    capacity: 40,
    hourly_rate: 7000,
    daily_rate: 50000,
    images: [
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-15",
    name: "Derawar Fort",
    description:
      "Massive square fortress in Cholistan Desert. Iconic 40 bastions visible from miles away.",
    address: "Cholistan Desert",
    city: "Bahawalpur",
    location_type: "heritage_site",
    amenities: ["Desert Access", "Camping", "Local Guides"],
    capacity: 60,
    hourly_rate: 15000,
    daily_rate: 120000,
    images: [
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-16",
    name: "Centaurus Mall Atrium",
    description:
      "Modern shopping mall with glass atrium and contemporary architecture. Great for commercial shoots.",
    address: "Jinnah Avenue",
    city: "Islamabad",
    location_type: "commercial",
    amenities: ["AC", "Parking", "Food Court", "Security"],
    capacity: 150,
    hourly_rate: 12000,
    daily_rate: 95000,
    images: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-17",
    name: "Shalimar Gardens",
    description:
      "Mughal gardens with terraced levels, fountains, and marble pavilions. UNESCO World Heritage Site.",
    address: "Grand Trunk Road",
    city: "Lahore",
    location_type: "heritage_site",
    amenities: ["Gardens", "Fountains", "Parking"],
    capacity: 200,
    hourly_rate: 22000,
    daily_rate: 200000,
    images: [
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-18",
    name: "Port Grand Food Street",
    description:
      "Waterfront entertainment complex with harbor views. Vibrant location for lifestyle and food content.",
    address: "Native Jetty Bridge",
    city: "Karachi",
    location_type: "commercial",
    amenities: ["Restaurants", "Parking", "Waterfront"],
    capacity: 300,
    hourly_rate: 10000,
    daily_rate: 80000,
    images: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-19",
    name: "Fairy Meadows Base Camp",
    description:
      "Alpine meadow with Nanga Parbat views. Remote location for adventure and nature content.",
    address: "Raikot Bridge",
    city: "Gilgit",
    location_type: "outdoor",
    amenities: ["Camping", "Trekking", "Local Guides"],
    capacity: 25,
    hourly_rate: 12000,
    daily_rate: 100000,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-20",
    name: "Karachi Press Club",
    description:
      "Historic press club with colonial architecture. Perfect for political dramas and period pieces.",
    address: "Shahrah-e-Kamal Ataturk",
    city: "Karachi",
    location_type: "heritage_site",
    amenities: ["Conference Hall", "Library", "Parking"],
    capacity: 120,
    hourly_rate: 9000,
    daily_rate: 70000,
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-21",
    name: "Minar-e-Pakistan Grounds",
    description:
      "National monument with vast grounds. Symbolic location for patriotic content and large gatherings.",
    address: "Iqbal Park",
    city: "Lahore",
    location_type: "public_landmark",
    amenities: ["Parking", "Security", "Open Grounds"],
    capacity: 1000,
    hourly_rate: 25000,
    daily_rate: 220000,
    images: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-22",
    name: "Quaid-e-Azam Residency",
    description:
      "Historic wooden structure in Ziarat. Last residence of Pakistan's founder.",
    address: "Ziarat Valley",
    city: "Ziarat",
    location_type: "heritage_site",
    amenities: ["Museum", "Gardens", "Parking"],
    capacity: 50,
    hourly_rate: 14000,
    daily_rate: 110000,
    images: [
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-23",
    name: "Emporium Mall Rooftop",
    description:
      "Modern mall rooftop with city views and contemporary architecture.",
    address: "Abdul Haque Road",
    city: "Lahore",
    location_type: "rooftop",
    amenities: ["AC", "Parking", "Food Court", "Cinema"],
    capacity: 100,
    hourly_rate: 11000,
    daily_rate: 85000,
    images: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-24",
    name: "Rawal Lake Viewpoint",
    description:
      "Serene lake with Margalla Hills backdrop. Perfect for romantic scenes and nature content.",
    address: "Rawal Road",
    city: "Islamabad",
    location_type: "outdoor",
    amenities: ["Boating", "Parking", "Picnic Areas"],
    capacity: 80,
    hourly_rate: 6000,
    daily_rate: 48000,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-25",
    name: "Nathia Gali Forest",
    description:
      "Dense pine forest in Galyat region. Misty mountain setting for atmospheric shots.",
    address: "Nathia Gali",
    city: "Abbottabad",
    location_type: "outdoor",
    amenities: ["Hiking Trails", "Accommodation", "Local Guides"],
    capacity: 40,
    hourly_rate: 7000,
    daily_rate: 55000,
    images: [
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-26",
    name: "Dolmen City Mall",
    description:
      "Upscale shopping mall with modern interiors. Great for commercial and lifestyle shoots.",
    address: "Tariq Road",
    city: "Karachi",
    location_type: "commercial",
    amenities: ["AC", "Parking", "Food Court", "Cinema"],
    capacity: 200,
    hourly_rate: 13000,
    daily_rate: 100000,
    images: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-27",
    name: "Rohtas Fort",
    description:
      "Massive 16th-century fort with 4km perimeter wall. UNESCO World Heritage Site.",
    address: "Jhelum District",
    city: "Jhelum",
    location_type: "heritage_site",
    amenities: ["Guided Tours", "Parking", "Historical Significance"],
    capacity: 100,
    hourly_rate: 20000,
    daily_rate: 175000,
    images: [
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-28",
    name: "Makli Necropolis",
    description:
      "Ancient burial site with ornate tombs and historical architecture. Unique atmospheric location.",
    address: "Thatta",
    city: "Thatta",
    location_type: "heritage_site",
    amenities: ["Historical Site", "Parking", "Guided Tours"],
    capacity: 60,
    hourly_rate: 16000,
    daily_rate: 130000,
    images: [
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: false,
  },
  {
    id: "loc-29",
    name: "Attabad Lake",
    description:
      "Turquoise glacial lake formed in 2010. Stunning backdrop for adventure and travel content.",
    address: "Gojal Valley",
    city: "Hunza",
    location_type: "outdoor",
    amenities: ["Boating", "Camping", "Photography"],
    capacity: 50,
    hourly_rate: 10000,
    daily_rate: 85000,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
  {
    id: "loc-30",
    name: "Pakistan Monument",
    description:
      "Modern national monument shaped like blooming flower. Iconic Islamabad landmark.",
    address: "Shakarparian Hills",
    city: "Islamabad",
    location_type: "public_landmark",
    amenities: ["Museum", "Parking", "Gardens"],
    capacity: 150,
    hourly_rate: 17000,
    daily_rate: 140000,
    images: [
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&q=80&w=800",
    ],
    available: true,
    featured: true,
  },
];

export const mockPackages = {
  "loc-1": [
    {
      id: "pkg-1",
      location_id: "loc-1",
      name: "Royal Heritage Shoot",
      description: "Exclusive access to main hall and courtyard for 12 hours.",
      included_services: ["Security", "Guide", "Tea/Coffee"],
      duration_hours: 12,
      price: 250000,
      available: true,
    },
  ],
  "loc-3": [
    {
      id: "pkg-2",
      location_id: "loc-3",
      name: "Bridal Campaign Special",
      description: "Golden hour access (4 PM - 8 PM) with rooftop usage.",
      included_services: ["Lighting Assistant", "Changing Room", "Generator"],
      duration_hours: 4,
      price: 45000,
      available: true,
    },
  ],
};

// ========== PRODUCTION COMPANIES (30+ entries) ==========
export const mockProductions = [
  {
    id: "prod-1",
    company_name: "The Crew Films",
    description:
      'A leading production house in Karachi with 25+ years of experience in TVCs, documentaries, and feature films. Known for "Manto" and "Dukhtar".',
    services_offered: [
      "Feature Film",
      "TVC Production",
      "Post Production",
      "Line Production",
    ],
    past_projects: [
      { name: "National Brand TVC", year: "2024", role: "Full Production" },
      { name: "Feature Film", year: "2023", role: "Co-Production" },
    ],
    website: "https://thecrewfilms.com",
    address: "DHA Phase 6",
    logo_url:
      "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35345678",
    },
  },
  {
    id: "prod-2",
    company_name: "Beaumont Films",
    description:
      "Lahore-based creative powerhouse specializing in high-end commercials and music videos. We merge art with advertising.",
    services_offered: [
      "Commercials",
      "Music Videos",
      "Color Grading",
      "Concept Art",
    ],
    past_projects: [
      { name: "Soda Campaign", year: "2023", role: "Production" },
      { name: "Music Video", year: "2023", role: "Director" },
    ],
    website: "https://beaumontfilms.com",
    address: "Gulberg III",
    logo_url:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 35712345",
    },
  },
  {
    id: "prod-3",
    company_name: "Jawad Sharif Films",
    description:
      "Award-winning production company in Islamabad focused on culturally significant documentaries and narrative films.",
    services_offered: [
      "Documentary",
      "Cinematography",
      "Editing",
      "Storytelling",
    ],
    past_projects: [
      { name: "Indus Blues", year: "2019", role: "Producer" },
      { name: "K2 Documentary", year: "2021", role: "Production" },
    ],
    website: "https://jawadshariffilms.com",
    address: "F-10 Markaz",
    logo_url:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Islamabad",
      phone: "+92 51 2109876",
    },
  },
  {
    id: "prod-4",
    company_name: "Hum Films",
    description:
      'Major film production and distribution company. Produced blockbusters like "Bin Roye" and "Parwaaz Hai Junoon".',
    services_offered: [
      "Feature Films",
      "Distribution",
      "Marketing",
      "Post Production",
    ],
    past_projects: [
      { name: "Parwaaz Hai Junoon", year: "2018", role: "Producer" },
      { name: "Bin Roye", year: "2015", role: "Producer" },
    ],
    website: "https://humfilms.com",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35123456",
    },
  },
  {
    id: "prod-5",
    company_name: "Six Sigma Plus",
    description:
      "Leading production house for drama serials and telefilms. Known for high-quality TV content.",
    services_offered: ["TV Dramas", "Telefilms", "Web Series", "Direction"],
    past_projects: [
      { name: "Drama Serial", year: "2024", role: "Production" },
      { name: "Telefilm", year: "2023", role: "Direction" },
    ],
    website: "https://sixsigmaplus.tv",
    address: "Model Town",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 35234567",
    },
  },
  {
    id: "prod-6",
    company_name: "MD Productions",
    description:
      "Veteran production house with 30+ years in the industry. Specialists in period dramas and social content.",
    services_offered: ["Drama Production", "Period Pieces", "Social Content"],
    past_projects: [
      { name: "Historical Drama", year: "2023", role: "Producer" },
      { name: "Social Drama", year: "2022", role: "Producer" },
    ],
    website: "https://mdproductions.pk",
    address: "Nazimabad",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36345678",
    },
  },
  {
    id: "prod-7",
    company_name: "Evernew Studios",
    description:
      "Modern production facility with in-house post-production and VFX capabilities.",
    services_offered: [
      "Studio Rental",
      "VFX",
      "Post Production",
      "Sound Design",
    ],
    past_projects: [
      { name: "VFX Project", year: "2024", role: "VFX House" },
      { name: "Commercial", year: "2023", role: "Post Production" },
    ],
    website: "https://evernewstudios.com",
    address: "Johar Town",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 35345678",
    },
  },
  {
    id: "prod-8",
    company_name: "ARY Films",
    description:
      "Part of ARY Digital Network. Major player in Pakistani cinema with nationwide distribution.",
    services_offered: [
      "Film Production",
      "Distribution",
      "Marketing",
      "Cinema Chain",
    ],
    past_projects: [
      { name: "Jawani Phir Nahi Ani 2", year: "2018", role: "Producer" },
      { name: "Teefa in Trouble", year: "2018", role: "Distributor" },
    ],
    website: "https://aryfilms.tv",
    address: "PECHS",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 34567890",
    },
  },
  {
    id: "prod-9",
    company_name: "Showcase Productions",
    description:
      "Boutique production house focusing on artistic and independent cinema.",
    services_offered: ["Independent Films", "Art House", "Festival Circuit"],
    past_projects: [
      { name: "Indie Film", year: "2023", role: "Producer" },
      { name: "Short Film", year: "2022", role: "Director" },
    ],
    website: "https://showcasefilms.pk",
    address: "F-7 Markaz",
    logo_url:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: false,
    profiles: {
      city: "Islamabad",
      phone: "+92 51 2234567",
    },
  },
  {
    id: "prod-10",
    company_name: "Big Bang Entertainment",
    description:
      "Youth-focused production house creating content for digital and TV platforms.",
    services_offered: ["Web Series", "Digital Content", "Youth Programming"],
    past_projects: [
      { name: "Web Series", year: "2024", role: "Producer" },
      { name: "YouTube Content", year: "2023", role: "Production" },
    ],
    website: "https://bigbangent.com",
    address: "DHA Phase 5",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35456789",
    },
  },
  {
    id: "prod-11",
    company_name: "Momina Duraid Productions",
    description:
      "Leading drama production house known for quality content and star-studded casts.",
    services_offered: ["TV Dramas", "Telefilms", "Casting", "Direction"],
    past_projects: [
      { name: "Humsafar", year: "2011", role: "Producer" },
      { name: "Yakeen Ka Safar", year: "2017", role: "Producer" },
    ],
    website: "https://mdproductions.tv",
    address: "Gulberg",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 35567890",
    },
  },
  {
    id: "prod-12",
    company_name: "7th Sky Entertainment",
    description:
      "Prolific drama production house with multiple hit serials running simultaneously.",
    services_offered: ["Drama Serials", "Telefilms", "Content Creation"],
    past_projects: [
      { name: "Khuda Aur Mohabbat", year: "2021", role: "Producer" },
      { name: "Raqs-e-Bismil", year: "2021", role: "Producer" },
    ],
    website: "https://7thskyent.com",
    address: "Johar Town",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 35678901",
    },
  },
  {
    id: "prod-13",
    company_name: "Filmwala Pictures",
    description:
      "Innovative production company focusing on commercial cinema with social messages.",
    services_offered: ["Feature Films", "Social Cinema", "Distribution"],
    past_projects: [
      { name: "Actor in Law", year: "2016", role: "Producer" },
      { name: "Load Wedding", year: "2018", role: "Producer" },
    ],
    website: "https://filmwala.com",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35789012",
    },
  },
  {
    id: "prod-14",
    company_name: "Geo Films",
    description:
      "Film division of Geo Network. Major producer and distributor of Pakistani cinema.",
    services_offered: [
      "Film Production",
      "Distribution",
      "Marketing",
      "Promotion",
    ],
    past_projects: [
      { name: "Wrong No.", year: "2015", role: "Producer" },
      { name: "Mah-e-Mir", year: "2016", role: "Producer" },
    ],
    website: "https://geofilms.com.pk",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35890123",
    },
  },
  {
    id: "prod-15",
    company_name: "Shiny Toy Guns",
    description:
      "Creative agency and production house specializing in music videos and branded content.",
    services_offered: [
      "Music Videos",
      "Branded Content",
      "Commercials",
      "Creative Direction",
    ],
    past_projects: [
      { name: "Music Video Campaign", year: "2024", role: "Director" },
      { name: "Brand TVC", year: "2023", role: "Production" },
    ],
    website: "https://shinytoyguns.com",
    address: "DHA Phase 6",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 35901234",
    },
  },
  {
    id: "prod-16",
    company_name: "Hum TV Productions",
    description:
      "In-house production arm of Hum TV. Produces majority of network's original content.",
    services_offered: [
      "TV Dramas",
      "Morning Shows",
      "Game Shows",
      "Reality TV",
    ],
    past_projects: [
      { name: "Zindagi Gulzar Hai", year: "2012", role: "Producer" },
      { name: "Diyar-e-Dil", year: "2015", role: "Producer" },
    ],
    website: "https://hum.tv",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36012345",
    },
  },
  {
    id: "prod-17",
    company_name: "Mandviwalla Entertainment",
    description:
      "Cinema chain owners and film distributors. Key player in Pakistani film exhibition.",
    services_offered: [
      "Film Distribution",
      "Cinema Management",
      "Event Screenings",
    ],
    past_projects: [
      { name: "Cinema Operations", year: "2024", role: "Distributor" },
      { name: "Film Festival", year: "2023", role: "Organizer" },
    ],
    website: "https://mandviwalla.com",
    address: "Nishat Cinema",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36123456",
    },
  },
  {
    id: "prod-18",
    company_name: "IMGC Global Entertainment",
    description:
      "International production company with offices in Pakistan. Focus on cross-border content.",
    services_offered: [
      "International Co-Productions",
      "Distribution",
      "Content Licensing",
    ],
    past_projects: [
      { name: "International Project", year: "2023", role: "Co-Producer" },
      { name: "Distribution Deal", year: "2022", role: "Distributor" },
    ],
    website: "https://imgcglobal.com",
    address: "Gulberg",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 36234567",
    },
  },
  {
    id: "prod-19",
    company_name: "Cereal Entertainment",
    description:
      "Young production house creating fresh content for millennial and Gen-Z audiences.",
    services_offered: [
      "Web Series",
      "Short Films",
      "Digital Content",
      "Social Media",
    ],
    past_projects: [
      { name: "Web Series", year: "2024", role: "Producer" },
      { name: "Short Film", year: "2023", role: "Director" },
    ],
    website: "https://cerealent.com",
    address: "F-6 Markaz",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: false,
    profiles: {
      city: "Islamabad",
      phone: "+92 51 2345678",
    },
  },
  {
    id: "prod-20",
    company_name: "Samina Humayun Saeed Productions",
    description:
      "Veteran actress turned producer. Known for quality dramas with strong narratives.",
    services_offered: ["TV Dramas", "Telefilms", "Casting", "Production"],
    past_projects: [
      { name: "Durr-e-Shehwar", year: "2012", role: "Producer" },
      { name: "Daam", year: "2010", role: "Producer" },
    ],
    website: "https://shsproductions.tv",
    address: "DHA Phase 5",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36345678",
    },
  },
  {
    id: "prod-21",
    company_name: "Angelic Films",
    description:
      "Production house focusing on family-oriented content and social dramas.",
    services_offered: ["Family Dramas", "Social Content", "Telefilms"],
    past_projects: [
      { name: "Family Drama", year: "2023", role: "Producer" },
      { name: "Telefilm", year: "2022", role: "Production" },
    ],
    website: "https://angelicfilms.pk",
    address: "Model Town",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: false,
    profiles: {
      city: "Lahore",
      phone: "+92 42 36456789",
    },
  },
  {
    id: "prod-22",
    company_name: "Next Level Entertainment",
    description:
      "Modern production facility with focus on high-budget commercials and music videos.",
    services_offered: ["Commercials", "Music Videos", "Post Production", "VFX"],
    past_projects: [
      { name: "Brand Campaign", year: "2024", role: "Production" },
      { name: "Music Video", year: "2023", role: "Director" },
    ],
    website: "https://nextlevelent.com",
    address: "Bahria Town",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 36567890",
    },
  },
  {
    id: "prod-23",
    company_name: "Sarmad Khoosat Films",
    description:
      "Acclaimed director's production company. Known for artistic and critically acclaimed films.",
    services_offered: [
      "Art House Films",
      "Direction",
      "Scriptwriting",
      "Acting",
    ],
    past_projects: [
      { name: "Manto", year: "2015", role: "Director/Producer" },
      { name: "Zindagi Tamasha", year: "2020", role: "Director/Producer" },
    ],
    website: "https://sarmadkhoosat.com",
    address: "Gulberg",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 36678901",
    },
  },
  {
    id: "prod-24",
    company_name: "Haseeb Hasan Films",
    description:
      "Director-driven production company specializing in visually stunning narratives.",
    services_offered: [
      "Feature Films",
      "Direction",
      "Cinematography",
      "Editing",
    ],
    past_projects: [
      { name: "Parwaaz Hai Junoon", year: "2018", role: "Director" },
      { name: "Mann Mayal", year: "2016", role: "Director" },
    ],
    website: "https://haseebhasan.com",
    address: "DHA Phase 6",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36789012",
    },
  },
  {
    id: "prod-25",
    company_name: "Fahad Mustafa Productions",
    description: "Actor-producer creating commercial cinema with mass appeal.",
    services_offered: ["Feature Films", "Game Shows", "Production", "Acting"],
    past_projects: [
      { name: "Load Wedding", year: "2018", role: "Producer/Actor" },
      { name: "Jeeto Pakistan", year: "Ongoing", role: "Host/Producer" },
    ],
    website: "https://fahadmustafa.com",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36890123",
    },
  },
  {
    id: "prod-26",
    company_name: "Faysal Quraishi Productions",
    description:
      "Veteran actor's production house focusing on TV dramas and digital content.",
    services_offered: ["TV Dramas", "Web Series", "Acting", "Direction"],
    past_projects: [
      { name: "Bashar Momin", year: "2014", role: "Actor/Producer" },
      { name: "Fitoor", year: "2021", role: "Actor/Producer" },
    ],
    website: "https://faysalquraishi.tv",
    address: "DHA Phase 5",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 36901234",
    },
  },
  {
    id: "prod-27",
    company_name: "Wajahat Rauf Films",
    description:
      "Director and producer of commercial comedies and romantic films.",
    services_offered: [
      "Feature Films",
      "Direction",
      "Scriptwriting",
      "Production",
    ],
    past_projects: [
      { name: "Karachi Se Lahore", year: "2015", role: "Director" },
      { name: "Chhalawa", year: "2019", role: "Director/Producer" },
    ],
    website: "https://wajahatrauf.com",
    address: "Gulberg",
    logo_url:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Lahore",
      phone: "+92 42 37012345",
    },
  },
  {
    id: "prod-28",
    company_name: "Nabeel Qureshi Productions",
    description:
      "Director known for socially relevant commercial cinema with humor.",
    services_offered: [
      "Feature Films",
      "Direction",
      "Scriptwriting",
      "Editing",
    ],
    past_projects: [
      { name: "Actor in Law", year: "2016", role: "Director" },
      { name: "Load Wedding", year: "2018", role: "Director" },
    ],
    website: "https://nabeelqureshi.com",
    address: "DHA Phase 6",
    logo_url:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 37123456",
    },
  },
  {
    id: "prod-29",
    company_name: "Mehreen Jabbar Productions",
    description:
      "Award-winning director creating thought-provoking dramas and films.",
    services_offered: ["TV Dramas", "Feature Films", "Direction", "Production"],
    past_projects: [
      { name: "Dobara Phir Se", year: "2016", role: "Director" },
      { name: "Jackson Heights", year: "2015", role: "Director" },
    ],
    website: "https://mehreenjabbar.com",
    address: "Clifton",
    logo_url:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 37234567",
    },
  },
  {
    id: "prod-30",
    company_name: "Asim Raza Films",
    description:
      "Acclaimed director and cinematographer. Known for visually stunning work.",
    services_offered: [
      "Feature Films",
      "Commercials",
      "Cinematography",
      "Direction",
    ],
    past_projects: [
      { name: "Ho Mann Jahaan", year: "2016", role: "Director" },
      { name: "Parey Hut Love", year: "2019", role: "Director" },
    ],
    website: "https://asimraza.com",
    address: "DHA Phase 5",
    logo_url:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800",
    images: [],
    verified: true,
    profiles: {
      city: "Karachi",
      phone: "+92 21 37345678",
    },
  },
];
