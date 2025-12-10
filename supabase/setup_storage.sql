-- Enable the Storage extension
-- (This is usually enabled by default, but good to ensure)

-- 1. Create Storage Buckets
-- Note: We use 'public' buckets for easier access. Structure: bucket_id, bucket_name, public_access
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('portfolio', 'portfolio', true),
  ('locations', 'locations', true),
  ('productions', 'productions', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Set up RLS Policies for Storage
-- Allow authenticated users to upload files to their own folder
CREATE POLICY "Users can upload their own portfolio images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'portfolio' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can upload their own location images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'locations' AND 
  (storage.foldername(name))[2] = auth.uid()::text
);

CREATE POLICY "Users can upload their own production images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'productions' AND 
  (storage.foldername(name))[2] = auth.uid()::text
);

-- Allow everyone to view images
CREATE POLICY "Public Access to Portfolio"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'portfolio');

CREATE POLICY "Public Access to Locations"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'locations');

CREATE POLICY "Public Access to Productions"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'productions');

-- Allow users to delete their own images
CREATE POLICY "Users can delete their own portfolio images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'portfolio' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can delete their own location images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'locations' AND 
  (storage.foldername(name))[2] = auth.uid()::text
);

CREATE POLICY "Users can delete their own production images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'productions' AND 
  (storage.foldername(name))[2] = auth.uid()::text
);
