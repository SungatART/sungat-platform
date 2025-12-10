/*
  # Casting Agency Platform Schema

  ## Overview
  Complete database schema for a casting agency platform serving Pakistan's media industry.
  Supports talent management, production houses, location packages, and booking services.

  ## Tables Created

  1. **profiles**
     - Extends auth.users with role-based access
     - Roles: client, talent, production_house, location_provider, admin
     - Contains basic contact and profile information
     - Links to specialized profile tables based on role

  2. **talent_profiles**
     - Detailed talent information (actors, models, musicians, etc.)
     - Skills, experience, physical attributes
     - Portfolio images and demo reel links
     - Availability status and rate information

  3. **production_houses**
     - Production company profiles
     - Services offered, past projects
     - Contact and location information

  4. **locations**
     - Location listings for shoots
     - Amenities, capacity, pricing
     - Photo galleries and availability

  5. **location_packages**
     - Package deals for locations
     - Bundled services and pricing

  6. **art_services**
     - Art department services (props, costumes, makeup, etc.)
     - Service providers and pricing

  7. **bookings**
     - Talent and location booking requests
     - Status tracking and date management

  8. **inquiries**
     - General contact and inquiry forms
     - Client questions and service requests

  ## Security
  - RLS enabled on all tables
  - Policies for authenticated users based on roles
  - Public read access for browsing talent/locations
  - Write access restricted to owners and admins
*/

-- Create enum types
CREATE TYPE user_role AS ENUM ('client', 'talent', 'production_house', 'location_provider', 'admin');
CREATE TYPE talent_category AS ENUM ('actor', 'model', 'musician', 'dancer', 'voice_artist', 'influencer', 'other');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'rejected', 'completed', 'cancelled');
CREATE TYPE inquiry_status AS ENUM ('new', 'in_progress', 'resolved', 'closed');

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'client',
  full_name text NOT NULL,
  phone text,
  city text,
  bio text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Talent profiles table
CREATE TABLE IF NOT EXISTS talent_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  category talent_category NOT NULL,
  skills text[] DEFAULT '{}',
  experience_years integer DEFAULT 0,
  height_cm integer,
  weight_kg integer,
  age integer,
  languages text[] DEFAULT '{}',
  portfolio_images text[] DEFAULT '{}',
  demo_reel_url text,
  social_media jsonb DEFAULT '{}',
  hourly_rate numeric(10,2),
  daily_rate numeric(10,2),
  available boolean DEFAULT true,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE talent_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Talent profiles are viewable by everyone"
  ON talent_profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own talent profile"
  ON talent_profiles FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

CREATE POLICY "Users can update own talent profile"
  ON talent_profiles FOR UPDATE
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

-- Production houses table
CREATE TABLE IF NOT EXISTS production_houses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  company_name text NOT NULL,
  description text,
  services_offered text[] DEFAULT '{}',
  past_projects jsonb DEFAULT '[]',
  website text,
  address text,
  logo_url text,
  images text[] DEFAULT '{}',
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE production_houses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Production houses are viewable by everyone"
  ON production_houses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own production house"
  ON production_houses FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

CREATE POLICY "Users can update own production house"
  ON production_houses FOR UPDATE
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

-- Locations table
CREATE TABLE IF NOT EXISTS locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  address text NOT NULL,
  city text NOT NULL,
  location_type text NOT NULL,
  amenities text[] DEFAULT '{}',
  capacity integer,
  area_sqft integer,
  hourly_rate numeric(10,2),
  daily_rate numeric(10,2),
  images text[] DEFAULT '{}',
  available boolean DEFAULT true,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Locations are viewable by everyone"
  ON locations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own location"
  ON locations FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

CREATE POLICY "Users can update own location"
  ON locations FOR UPDATE
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

-- Location packages table
CREATE TABLE IF NOT EXISTS location_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  included_services text[] DEFAULT '{}',
  duration_hours integer NOT NULL,
  price numeric(10,2) NOT NULL,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE location_packages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Location packages are viewable by everyone"
  ON location_packages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Location owners can insert packages"
  ON location_packages FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM locations 
    WHERE locations.id = location_id 
    AND locations.user_id = auth.uid()
  ));

CREATE POLICY "Location owners can update packages"
  ON location_packages FOR UPDATE
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM locations 
    WHERE locations.id = location_id 
    AND locations.user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM locations 
    WHERE locations.id = location_id 
    AND locations.user_id = auth.uid()
  ));

-- Art services table
CREATE TABLE IF NOT EXISTS art_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  service_name text NOT NULL,
  category text NOT NULL,
  description text,
  pricing_info text,
  images text[] DEFAULT '{}',
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE art_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Art services are viewable by everyone"
  ON art_services FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own art service"
  ON art_services FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

CREATE POLICY "Users can update own art service"
  ON art_services FOR UPDATE
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = user_id 
    AND profiles.id = auth.uid()
  ));

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  talent_id uuid REFERENCES talent_profiles(id) ON DELETE CASCADE,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  package_id uuid REFERENCES location_packages(id) ON DELETE SET NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  status booking_status DEFAULT 'pending',
  message text,
  budget numeric(10,2),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT talent_or_location_required CHECK (talent_id IS NOT NULL OR location_id IS NOT NULL)
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    client_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM talent_profiles 
      WHERE talent_profiles.id = bookings.talent_id 
      AND talent_profiles.user_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM locations 
      WHERE locations.id = bookings.location_id 
      AND locations.user_id = auth.uid()
    )
  );

CREATE POLICY "Clients can create bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (client_id = auth.uid());

CREATE POLICY "Talent and location owners can update bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (
    client_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM talent_profiles 
      WHERE talent_profiles.id = bookings.talent_id 
      AND talent_profiles.user_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM locations 
      WHERE locations.id = bookings.location_id 
      AND locations.user_id = auth.uid()
    )
  )
  WITH CHECK (
    client_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM talent_profiles 
      WHERE talent_profiles.id = bookings.talent_id 
      AND talent_profiles.user_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM locations 
      WHERE locations.id = bookings.location_id 
      AND locations.user_id = auth.uid()
    )
  );

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status inquiry_status DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own inquiries"
  ON inquiries FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Anyone can create inquiries"
  ON inquiries FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_talent_profiles_category ON talent_profiles(category);
CREATE INDEX IF NOT EXISTS idx_talent_profiles_available ON talent_profiles(available);
CREATE INDEX IF NOT EXISTS idx_talent_profiles_featured ON talent_profiles(featured);
CREATE INDEX IF NOT EXISTS idx_locations_city ON locations(city);
CREATE INDEX IF NOT EXISTS idx_locations_available ON locations(available);
CREATE INDEX IF NOT EXISTS idx_locations_featured ON locations(featured);
CREATE INDEX IF NOT EXISTS idx_bookings_client ON bookings(client_id);
CREATE INDEX IF NOT EXISTS idx_bookings_talent ON bookings(talent_id);
CREATE INDEX IF NOT EXISTS idx_bookings_location ON bookings(location_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
