DROP POLICY "Authenticated can upload social media files" ON storage.objects;
CREATE POLICY "Service role can upload social media files"
ON storage.objects
FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'social-media');