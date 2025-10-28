import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, conversation_history } = await req.json();
    console.log('Received message:', message);

    const CODEWORDS_API_KEY = Deno.env.get('CODEWORDS_API_KEY');
    if (!CODEWORDS_API_KEY) {
      throw new Error('CODEWORDS_API_KEY is not configured');
    }

    // Call CodeWords AI API
    const response = await fetch('https://runtime.codewords.ai/run/next_chatbot_api_2c31df77', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CODEWORDS_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        conversation_history: conversation_history || [],
        user_id: 'web_user'
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('CodeWords API error:', response.status, errorText);
      throw new Error(`CodeWords API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('CodeWords response:', data);

    return new Response(JSON.stringify({ message: data.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in chat-codewords function:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error',
      success: false
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
