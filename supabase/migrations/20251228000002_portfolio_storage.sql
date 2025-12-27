-- Create a storage bucket for portfolio items
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio', 'portfolio', true) ON CONFLICT (id) DO NOTHING;
-- Policy to allow public access to view files
CREATE POLICY "Public Access" ON storage.objects FOR
SELECT USING (bucket_id = 'portfolio');
-- Policy to allow authenticated users to upload files to their own folder
CREATE POLICY "Authenticated users can upload media" ON storage.objects FOR
INSERT WITH CHECK (
        bucket_id = 'portfolio'
        AND auth.role() = 'authenticated'
        AND (storage.foldername(name)) [1] = auth.uid()::text
    );
-- Policy to allow users to update their own files
CREATE POLICY "Users can update own media" ON storage.objects FOR
UPDATE USING (
        bucket_id = 'portfolio'
        AND auth.uid()::text = (storage.foldername(name)) [1]
    );
-- Policy to allow users to delete their own files
CREATE POLICY "Users can delete own media" ON storage.objects FOR DELETE USING (
    bucket_id = 'portfolio'
    AND auth.uid()::text = (storage.foldername(name)) [1]
);