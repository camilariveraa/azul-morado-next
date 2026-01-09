-- Add length constraints to visits table to prevent storage exhaustion attacks
ALTER TABLE visits ADD CONSTRAINT utm_source_length CHECK (char_length(utm_source) <= 100);
ALTER TABLE visits ADD CONSTRAINT utm_medium_length CHECK (char_length(utm_medium) <= 100);
ALTER TABLE visits ADD CONSTRAINT utm_campaign_length CHECK (char_length(utm_campaign) <= 200);
ALTER TABLE visits ADD CONSTRAINT utm_content_length CHECK (char_length(utm_content) <= 200);
ALTER TABLE visits ADD CONSTRAINT utm_term_length CHECK (char_length(utm_term) <= 100);
ALTER TABLE visits ADD CONSTRAINT page_path_length CHECK (char_length(page_path) <= 500);
ALTER TABLE visits ADD CONSTRAINT user_agent_length CHECK (char_length(user_agent) <= 500);
ALTER TABLE visits ADD CONSTRAINT referrer_length CHECK (char_length(referrer) <= 500);
ALTER TABLE visits ADD CONSTRAINT session_id_length CHECK (char_length(session_id) <= 100);

-- Create rate limiting function to prevent spam/flooding attacks
CREATE OR REPLACE FUNCTION check_visit_rate_limit()
RETURNS TRIGGER AS $$
BEGIN
  -- Allow max 10 inserts per session per hour
  IF (SELECT COUNT(*) FROM visits 
      WHERE session_id = NEW.session_id 
      AND created_at > NOW() - INTERVAL '1 hour') > 10 THEN
    RAISE EXCEPTION 'Rate limit exceeded';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for rate limiting
CREATE TRIGGER visit_rate_limit_trigger
BEFORE INSERT ON visits
FOR EACH ROW
EXECUTE FUNCTION check_visit_rate_limit();