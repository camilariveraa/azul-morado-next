import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';

export const UTMTracker = () => {
  useEffect(() => {
    const trackVisit = async () => {
      const params = new URLSearchParams(window.location.search);
      
      // Get or create session ID
      let sessionId = localStorage.getItem('utm_session_id');
      if (!sessionId) {
        sessionId = uuidv4();
        localStorage.setItem('utm_session_id', sessionId);
      }
      
      // Only track if there are UTM params and not already tracked this session
      const hasUtmParams = params.has('utm_source') || params.has('utm_medium') || params.has('utm_campaign');
      const alreadyTracked = sessionStorage.getItem('utm_tracked');
      
      if (hasUtmParams && !alreadyTracked) {
        await supabase.from('visits').insert({
          utm_source: params.get('utm_source'),
          utm_medium: params.get('utm_medium'),
          utm_campaign: params.get('utm_campaign'),
          utm_content: params.get('utm_content'),
          utm_term: params.get('utm_term'),
          referrer: document.referrer || null,
          user_agent: navigator.userAgent,
          page_path: window.location.pathname,
          session_id: sessionId
        });
        
        sessionStorage.setItem('utm_tracked', 'true');
      }
    };
    
    trackVisit();
  }, []);
  
  return null;
};
