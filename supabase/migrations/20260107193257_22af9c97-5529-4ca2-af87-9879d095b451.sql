-- Create visits table for UTM tracking
CREATE TABLE public.visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,
  referrer TEXT,
  user_agent TEXT,
  page_path TEXT,
  session_id TEXT
);

-- Enable RLS
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts for tracking
CREATE POLICY "Allow anonymous inserts" ON public.visits 
FOR INSERT WITH CHECK (true);

-- Allow public read for analytics (you can restrict this later with auth)
CREATE POLICY "Allow public read" ON public.visits 
FOR SELECT USING (true);

-- Create index for common queries
CREATE INDEX idx_visits_created_at ON public.visits(created_at DESC);
CREATE INDEX idx_visits_utm_source ON public.visits(utm_source);
CREATE INDEX idx_visits_utm_content ON public.visits(utm_content);