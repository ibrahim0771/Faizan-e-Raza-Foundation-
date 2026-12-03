// Supabase Edge Function: admin-operations
// Strictly enforces non-anonymous authorized administrator authentication before executing any admin action.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized: Missing Authorization token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';

    const adminClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: userData, error: userErr } = await adminClient.auth.getUser();
    if (userErr || !userData.user) {
      return new Response(JSON.stringify({ error: 'Unauthorized: Invalid administrator session' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Explicitly block anonymous Supabase Auth users from administrative operations
    if (userData.user.is_anonymous) {
      return new Response(JSON.stringify({ error: 'Forbidden: Anonymous participants cannot access admin operations' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify server-side authorization via RLS/RPC check
    const { data: isAuthorized, error: checkErr } = await adminClient.rpc('is_authorized_admin');
    if (checkErr || !isAuthorized) {
      return new Response(JSON.stringify({ error: 'Forbidden: Account is not an authorized administrator' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const { action, payload } = body;

    if (action === 'update_participant_status') {
      const { data, error } = await adminClient.rpc('admin_update_participant_status', {
        p_participant_id: payload.participant_id,
        p_status: payload.status,
        p_reason: payload.reason || 'Admin status update',
      });
      if (error) throw error;
      return new Response(JSON.stringify({ data }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'moderate_submission') {
      const { data, error } = await adminClient.rpc('admin_moderate_submission', {
        p_submission_id: payload.submission_id,
        p_correct_answers: payload.correct_answers,
        p_total_questions: payload.total_questions,
        p_points: payload.points,
        p_reason: payload.reason,
      });
      if (error) throw error;
      return new Response(JSON.stringify({ data }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'grant_award') {
      const { data, error } = await adminClient.rpc('admin_grant_participant_award', {
        p_participant_id: payload.participant_id,
        p_title: payload.title,
        p_description: payload.description,
        p_award_type: payload.award_type,
        p_session_details: payload.session_details || null,
      });
      if (error) throw error;
      return new Response(JSON.stringify({ data }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown administrative action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
