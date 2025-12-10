
export const mockTalents = [
  {
    id: 'talent-1',
    category: 'actor',
    skills: ['Method Acting', 'Voice Modulation', 'Urdu Diction', 'Horse Riding'],
    experience_years: 8,
    age: 29,
    languages: ['Urdu', 'English', 'Punjabi'],
    portfolio_images: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800'],
    daily_rate: 150000,
    available: true,
    featured: true,
    user_id: 'u1',
    profiles: {
      full_name: 'Zain Abbas',
      city: 'Karachi',
      avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100',
      role: 'Actor'
    }
  },
  {
    id: 'talent-2',
    category: 'model',
    skills: ['Runway', 'Bridal', 'Commercial Print', 'Editorial'],
    experience_years: 5,
    age: 24,
    languages: ['Urdu', 'English'],
    portfolio_images: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'],
    daily_rate: 100000,
    available: true,
    featured: true,
    user_id: 'u2',
    profiles: {
      full_name: 'Amna Sheikh',
      city: 'Lahore',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      role: 'Model'
    }
  },
  {
    id: 'talent-3',
    category: 'musician',
    skills: ['Classical Vocals', 'Guitar', 'Composition', 'Sufi Rock'],
    experience_years: 12,
    age: 32,
    languages: ['Urdu', 'Punjabi', 'English'],
    portfolio_images: ['https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800'],
    daily_rate: 200000,
    available: true,
    featured: true,
    user_id: 'u3',
    profiles: {
      full_name: 'Bilal Rocks',
      city: 'Islamabad',
      avatar_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=100',
      role: 'Musician'
    }
  },
  {
    id: 'talent-4',
    category: 'voice_artist',
    skills: ['Commercial Voiceovers', 'Dubbing', 'Documentary Narration'],
    experience_years: 6,
    age: 35,
    languages: ['Urdu', 'English', 'Sindhi'],
    portfolio_images: ['https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=800'],
    daily_rate: 45000,
    available: true,
    featured: false,
    user_id: 'u4',
    profiles: {
      full_name: 'Omar Voice',
      city: 'Karachi',
      avatar_url: 'https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=100',
      role: 'Voice Artist'
    }
  },
  {
    id: 'talent-5',
    category: 'actor',
    skills: ['Theatre', 'Improv', 'Comedy', 'Host'],
    experience_years: 4,
    age: 26,
    languages: ['Urdu', 'English'],
    portfolio_images: ['https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=800'],
    daily_rate: 60000,
    available: true,
    featured: false,
    user_id: 'u5',
    profiles: {
      full_name: 'Fahad Mirza',
      city: 'Lahore',
      avatar_url: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=100',
      role: 'Actor'
    }
  }
];

export const mockLocations = [
  {
    id: 'loc-1',
    name: 'Khaplu Palace',
    description: 'A 19th-century marvel in Skardu, offering breathtaking mountain backdrops and authentic Tibetan-style architecture. Ideal for period dramas and high-end fashion shoots.',
    address: 'Khaplu, Ghanche District',
    city: 'Skardu',
    location_type: 'heritage_site',
    amenities: ['Accommodation', 'Catering', 'Security', 'Mountain View'],
    capacity: 100,
    hourly_rate: 25000,
    daily_rate: 250000,
    images: ['https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=800'],
    available: true,
    featured: true
  },
  {
    id: 'loc-2',
    name: 'Frere Hall Gardens',
    description: 'Iconic colonial-era building with lush gardens in the heart of Karachi. Perfect for outdoor sequences, music videos, and architectural shots.',
    address: 'Fatima Jinnah Road',
    city: 'Karachi',
    location_type: 'public_landmark',
    amenities: ['Parking', 'Public Access', 'Restrooms'],
    capacity: 500,
    hourly_rate: 15000,
    daily_rate: 100000,
    images: ['https://images.unsplash.com/photo-1580838183020-0382594ec491?auto=format&fit=crop&q=80&w=800'],
    available: true,
    featured: true
  },
  {
    id: 'loc-3',
    name: 'Ancient Haveli - Walled City',
    description: 'A preserved 19th-century Haveli with intricate woodwork and central courtyard, located in the heart of Old Lahore. Captures the true essence of Punjab.',
    address: 'Delhi Gate, Walled City',
    city: 'Lahore',
    location_type: 'heritage_site',
    amenities: ['Changing Rooms', 'Generator', 'Rooftop Access'],
    capacity: 50,
    hourly_rate: 12000,
    daily_rate: 80000,
    images: ['https://images.unsplash.com/photo-1627814237194-d4eb61f2385c?auto=format&fit=crop&q=80&w=800'],
    available: true,
    featured: true
  },
  {
    id: 'loc-4',
    name: 'Seaview Modern Loft',
    description: 'Contemporary daylight studio with panoramic views of the Arabian Sea. Minimalist white interior suitable for TVCs and interviews.',
    address: 'DHA Phase 8',
    city: 'Karachi',
    location_type: 'studio',
    amenities: ['WiFi', 'AC', 'Makeup Area', 'Kitchen'],
    capacity: 30,
    hourly_rate: 8000,
    daily_rate: 55000,
    images: ['https://images.unsplash.com/photo-1598899134739-258410d99bc9?auto=format&fit=crop&q=80&w=800'],
    available: true,
    featured: false
  },
  {
    id: 'loc-5',
    name: 'Neelum Valley Resort',
    description: 'Scenic riverside location in Azad Kashmir, surrounded by dense forests and waterfalls. The ultimate spot for nature-centric cinematography.',
    address: 'Karen, Neelum Valley',
    city: 'Muzaffarabad',
    location_type: 'resort',
    amenities: ['Catering', 'Boat Access', 'Cabins'],
    capacity: 150,
    hourly_rate: 10000,
    daily_rate: 90000,
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'],
    available: true,
    featured: true
  }
];

export const mockPackages = {
  'loc-1': [
    {
      id: 'pkg-1',
      location_id: 'loc-1',
      name: 'Royal Heritage Shoot',
      description: 'Exclusive access to main hall and courtyard for 12 hours.',
      included_services: ['Security', 'Guide', 'Tea/Coffee'],
      duration_hours: 12,
      price: 250000,
      available: true
    }
  ],
  'loc-3': [
    {
      id: 'pkg-2',
      location_id: 'loc-3',
      name: 'Bridal Campaign Special',
      description: 'Golden hour access (4 PM - 8 PM) with rooftop usage.',
      included_services: ['Lighting Assistant', 'Changing Room', 'Generator'],
      duration_hours: 4,
      price: 45000,
      available: true
    }
  ]
};

export const mockProductions = [
  {
    id: 'prod-1',
    company_name: 'The Crew Films',
    description: 'A leading production house in Karachi with 25+ years of experience in TVCs, documentaries, and feature films. Known for "Manto" and "Dukhtar".',
    services_offered: ['Feature Film', 'TVC Production', 'Post Production', 'Line Production'],
    past_projects: [
      { name: 'National Brand TVC', year: '2024', role: 'Full Production' },
      { name: 'Feature Film', year: '2023', role: 'Co-Production' }
    ],
    website: 'https://thecrewfilms.com',
    address: 'DHA Phase 6',
    logo_url: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=800',
    images: [],
    verified: true,
    profiles: {
      city: 'Karachi',
      phone: '+92 21 35345678'
    }
  },
  {
    id: 'prod-2',
    company_name: 'Beaumont Films',
    description: 'Lahore-based creative powerhouse specializing in high-end commercials and music videos. We merge art with advertising.',
    services_offered: ['Commercials', 'Music Videos', 'Color Grading', 'Concept Art'],
    past_projects: [
      { name: 'Soda Campaign', year: '2023', role: 'Production' },
      { name: 'Music Video', year: '2023', role: 'Director' }
    ],
    website: 'https://beaumontfilms.com',
    address: 'Gulberg III',
    logo_url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800',
    images: [],
    verified: true,
    profiles: {
      city: 'Lahore',
      phone: '+92 42 35712345'
    }
  },
  {
    id: 'prod-3',
    company_name: 'Jawad Sharif Films',
    description: 'Award-winning production company in Islamabad focused on culturally significant documentaries and narrative films.',
    services_offered: ['Documentary', 'Cinematography', 'Editing', 'Storytelling'],
    past_projects: [
      { name: 'Indus Blues', year: '2019', role: 'Producer' },
      { name: 'K2 Documentary', year: '2021', role: 'Production' }
    ],
    website: 'https://jawadshariffilms.com',
    address: 'F-10 Markaz',
    logo_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
    images: [],
    verified: true,
    profiles: {
      city: 'Islamabad',
      phone: '+92 51 2109876'
    }
  }
];
