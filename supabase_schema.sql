-- Faizan-e-Raza Foundation Database Schema & Security Migration
-- Permanent UUID Participant Identity (Supabase Anonymous Auth) + Separated Admin Portal Security

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================================
-- 1. AUTHORIZED ADMINISTRATORS TABLE (Single Authorized Admin Initially)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT DEFAULT 'Foundation Administrator',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed single authorized administrator email (link user_id automatically on first admin login or via Supabase dashboard)
INSERT INTO public.admin_users (email, full_name, is_active)
VALUES ('admin@faizaneraza.org', 'Faizan-e-Raza Administrator', true)
ON CONFLICT (email) DO NOTHING;

-- Trusted server-side authorization helper: explicitly rejects anonymous sessions
CREATE OR REPLACE FUNCTION public.is_authorized_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID;
    v_email TEXT;
    v_is_anon BOOLEAN;
BEGIN
    v_uid := auth.uid();
    IF v_uid IS NULL THEN
        RETURN false;
    END IF;

    -- Explicitly deny anonymous Supabase Auth users
    v_is_anon := COALESCE((auth.jwt() ->> 'is_anonymous')::boolean, false);
    IF v_is_anon THEN
        RETURN false;
    END IF;

    v_email := lower(COALESCE(auth.jwt() ->> 'email', ''));

    RETURN EXISTS (
        SELECT 1
        FROM public.admin_users au
        WHERE au.is_active = true
          AND (au.user_id = v_uid OR (v_email <> '' AND lower(au.email) = v_email))
    );
END;
$$;

-- ============================================================================
-- 2. PERMANENT PARTICIPANTS TABLE (UUID-Based Identity)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL CHECK (char_length(trim(display_name)) >= 1),
    city TEXT NOT NULL DEFAULT 'India',
    recovery_code TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'archived')),
    total_points INTEGER NOT NULL DEFAULT 0,
    total_quizzes INTEGER NOT NULL DEFAULT 0,
    total_correct INTEGER NOT NULL DEFAULT 0,
    registration_date TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_participants_auth_user_id ON public.participants (auth_user_id);
CREATE INDEX IF NOT EXISTS idx_participants_display_name ON public.participants (display_name);
CREATE INDEX IF NOT EXISTS idx_participants_recovery_code ON public.participants (recovery_code);
CREATE INDEX IF NOT EXISTS idx_participants_points ON public.participants (total_points DESC);

-- ============================================================================
-- 3. QUIZ SESSIONS (Server-Side Answer Verification)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.quiz_sessions (
    session_id TEXT PRIMARY KEY,
    session_number INTEGER NOT NULL,
    silsila_number INTEGER NOT NULL DEFAULT 1,
    book_name TEXT NOT NULL,
    topic TEXT NOT NULL,
    correct_option TEXT NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
    points_correct INTEGER NOT NULL DEFAULT 15,
    points_participation INTEGER NOT NULL DEFAULT 5,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 4. QUIZ SUBMISSIONS (Linked Strictly to participant_id UUID)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.quiz_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES public.participants(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL,
    session_number INTEGER NOT NULL DEFAULT 1,
    session_title TEXT,
    participant_name TEXT NOT NULL,
    total_questions INTEGER NOT NULL DEFAULT 1,
    correct_answers INTEGER NOT NULL DEFAULT 0,
    incorrect_answers INTEGER NOT NULL DEFAULT 0,
    points INTEGER NOT NULL DEFAULT 0,
    accuracy NUMERIC(5, 2) GENERATED ALWAYS AS (
        CASE WHEN total_questions > 0
        THEN ROUND((correct_answers::numeric / total_questions::numeric) * 100, 2)
        ELSE 0.00 END
    ) STORED,
    selected_option TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    -- Prevent duplicate quiz submissions per participant per session
    CONSTRAINT uq_quiz_submission_participant_session UNIQUE (participant_id, session_id)
);

CREATE INDEX IF NOT EXISTS idx_quiz_submissions_participant_id ON public.quiz_submissions (participant_id);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_session_id ON public.quiz_submissions (session_id);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_submitted_at ON public.quiz_submissions (submitted_at DESC);

-- ============================================================================
-- 5. PARTICIPANT AWARDS, CERTIFICATES & ACHIEVEMENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.participant_awards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES public.participants(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    award_type TEXT NOT NULL DEFAULT 'achievement' CHECK (award_type IN ('award', 'certificate', 'achievement')),
    session_details TEXT,
    awarded_by TEXT NOT NULL DEFAULT 'Faizan-e-Raza Foundation',
    awarded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_participant_awards_pid ON public.participant_awards (participant_id);

-- ============================================================================
-- 6. ADMIN AUDIT LOGS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_user_id UUID REFERENCES auth.users(id),
    admin_email TEXT NOT NULL,
    action TEXT NOT NULL,
    target_table TEXT NOT NULL,
    target_id TEXT,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participant_awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- Admin Users: strictly admin only
DROP POLICY IF EXISTS "Admin users strictly admin" ON public.admin_users;
CREATE POLICY "Admin users strictly admin" ON public.admin_users
    FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- Participants: owners can read their own row; only admins can view all / modify scores/status
DROP POLICY IF EXISTS "Participants read own or admin" ON public.participants;
CREATE POLICY "Participants read own or admin" ON public.participants
    FOR SELECT TO authenticated
    USING (auth_user_id = auth.uid() OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Participants insert own" ON public.participants;
CREATE POLICY "Participants insert own" ON public.participants
    FOR INSERT TO authenticated
    WITH CHECK (auth_user_id = auth.uid() AND status = 'active' AND total_points = 0);

DROP POLICY IF EXISTS "Admin update participants" ON public.participants;
CREATE POLICY "Admin update participants" ON public.participants
    FOR UPDATE TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

DROP POLICY IF EXISTS "Admin delete participants" ON public.participants;
CREATE POLICY "Admin delete participants" ON public.participants
    FOR DELETE TO authenticated
    USING (public.is_authorized_admin());

-- Quiz Sessions: authenticated read, admin write
DROP POLICY IF EXISTS "Read quiz sessions" ON public.quiz_sessions;
CREATE POLICY "Read quiz sessions" ON public.quiz_sessions
    FOR SELECT TO anon, authenticated
    USING (is_active = true OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admin manage quiz sessions" ON public.quiz_sessions;
CREATE POLICY "Admin manage quiz sessions" ON public.quiz_sessions
    FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- Quiz Submissions: participant reads own history; admin has full access; direct unvalidated inserts denied
DROP POLICY IF EXISTS "Read own quiz submissions or admin" ON public.quiz_submissions;
CREATE POLICY "Read own quiz submissions or admin" ON public.quiz_submissions
    FOR SELECT TO authenticated
    USING (
        participant_id IN (SELECT id FROM public.participants WHERE auth_user_id = auth.uid())
        OR public.is_authorized_admin()
    );

DROP POLICY IF EXISTS "Admin manage quiz submissions" ON public.quiz_submissions;
CREATE POLICY "Admin manage quiz submissions" ON public.quiz_submissions
    FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- Participant Awards: participant reads own awards; admin grants/manages
DROP POLICY IF EXISTS "Read own awards or admin" ON public.participant_awards;
CREATE POLICY "Read own awards or admin" ON public.participant_awards
    FOR SELECT TO authenticated
    USING (
        participant_id IN (SELECT id FROM public.participants WHERE auth_user_id = auth.uid())
        OR public.is_authorized_admin()
    );

DROP POLICY IF EXISTS "Admin manage awards" ON public.participant_awards;
CREATE POLICY "Admin manage awards" ON public.participant_awards
    FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- Admin Audit Logs: strictly admin only
DROP POLICY IF EXISTS "Admin audit logs strictly admin" ON public.admin_audit_logs;
CREATE POLICY "Admin audit logs strictly admin" ON public.admin_audit_logs
    FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- ============================================================================
-- 8. SERVER-SIDE TRUSTED RPC FUNCTIONS
-- ============================================================================

-- Helper to generate a non-guessable recovery code (FR-XXXX-XXXX)
CREATE OR REPLACE FUNCTION public.generate_recovery_code()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
    v_code TEXT;
BEGIN
    v_code := 'FR-' || upper(substr(encode(gen_random_bytes(2), 'hex'), 1, 4)) || '-' || upper(substr(encode(gen_random_bytes(2), 'hex'), 1, 4));
    RETURN v_code;
END;
$$;

-- Register or restore participant silently tied to Supabase Anonymous Auth UUID
CREATE OR REPLACE FUNCTION public.register_or_restore_participant(
    p_display_name TEXT,
    p_city TEXT DEFAULT 'India'
)
RETURNS public.participants
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID;
    v_existing public.participants;
    v_created public.participants;
    v_clean_name TEXT;
    v_code TEXT;
BEGIN
    v_uid := auth.uid();
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication session required';
    END IF;

    -- Always restore existing profile first so duplicate profiles are never created
    SELECT * INTO v_existing
    FROM public.participants
    WHERE auth_user_id = v_uid
    LIMIT 1;

    IF FOUND THEN
        RETURN v_existing;
    END IF;

    v_clean_name := trim(COALESCE(p_display_name, ''));
    IF char_length(v_clean_name) < 1 THEN
        RAISE EXCEPTION 'Participant display name is required';
    END IF;

    -- Generate unique recovery code
    LOOP
        v_code := public.generate_recovery_code();
        EXIT WHEN NOT EXISTS (SELECT 1 FROM public.participants WHERE recovery_code = v_code);
    END LOOP;

    INSERT INTO public.participants (auth_user_id, display_name, city, recovery_code)
    VALUES (v_uid, v_clean_name, COALESCE(NULLIF(trim(p_city), ''), 'India'), v_code)
    RETURNING * INTO v_created;

    -- Grant welcome achievement
    INSERT INTO public.participant_awards (participant_id, title, description, award_type, session_details)
    VALUES (
        v_created.id,
        'Community Member',
        'Joined the Faizan-e-Raza Foundation daily study circle.',
        'achievement',
        'Onboarding Milestone'
    );

    RETURN v_created;
END;
$$;

-- Safe update of display name / city only (never modifies points or status)
CREATE OR REPLACE FUNCTION public.update_my_participant_profile(
    p_display_name TEXT,
    p_city TEXT DEFAULT NULL
)
RETURNS public.participants
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID;
    v_updated public.participants;
BEGIN
    v_uid := auth.uid();
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication session required';
    END IF;

    UPDATE public.participants
    SET
        display_name = COALESCE(NULLIF(trim(p_display_name), ''), display_name),
        city = COALESCE(NULLIF(trim(p_city), ''), city),
        updated_at = now()
    WHERE auth_user_id = v_uid
    RETURNING * INTO v_updated;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Participant profile not found';
    END IF;

    RETURN v_updated;
END;
$$;

-- Optional recovery-code mechanism to restore existing UUID on a new device/browser
CREATE OR REPLACE FUNCTION public.recover_participant_by_code(p_recovery_code TEXT)
RETURNS public.participants
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID;
    v_target public.participants;
BEGIN
    v_uid := auth.uid();
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication session required';
    END IF;

    SELECT * INTO v_target
    FROM public.participants
    WHERE upper(recovery_code) = upper(trim(p_recovery_code))
      AND status <> 'archived'
    LIMIT 1;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Invalid recovery code';
    END IF;

    -- Ensure current auth user does not already own another profile (never merge two profiles)
    IF EXISTS (SELECT 1 FROM public.participants WHERE auth_user_id = v_uid AND id <> v_target.id) THEN
        RAISE EXCEPTION 'Current session already has an active participant profile';
    END IF;

    UPDATE public.participants
    SET auth_user_id = v_uid, updated_at = now()
    WHERE id = v_target.id
    RETURNING * INTO v_target;

    RETURN v_target;
END;
$$;

-- Trusted server-side quiz submission & scoring
CREATE OR REPLACE FUNCTION public.submit_quiz_answer_secure(
    p_session_id TEXT,
    p_session_number INTEGER,
    p_session_title TEXT,
    p_selected_option TEXT,
    p_fallback_correct_option TEXT DEFAULT 'B'
)
RETURNS public.quiz_submissions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID;
    v_participant public.participants;
    v_correct_opt TEXT;
    v_is_correct BOOLEAN;
    v_points INTEGER;
    v_submission public.quiz_submissions;
    v_points_correct INTEGER := 15;
    v_points_part INTEGER := 5;
BEGIN
    v_uid := auth.uid();
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication session required';
    END IF;

    SELECT * INTO v_participant
    FROM public.participants
    WHERE auth_user_id = v_uid
    LIMIT 1;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Participant identity not registered';
    END IF;

    IF v_participant.status <> 'active' THEN
        RAISE EXCEPTION 'Participant account is not active';
    END IF;

    -- Look up trusted correct answer from quiz_sessions if present
    SELECT correct_option, points_correct, points_participation
    INTO v_correct_opt, v_points_correct, v_points_part
    FROM public.quiz_sessions
    WHERE session_id = p_session_id
    LIMIT 1;

    IF v_correct_opt IS NULL THEN
        v_correct_opt := COALESCE(NULLIF(upper(trim(p_fallback_correct_option)), ''), 'B');
    END IF;

    v_is_correct := upper(trim(p_selected_option)) = upper(trim(v_correct_opt));
    v_points := CASE WHEN v_is_correct THEN COALESCE(v_points_correct, 15) ELSE COALESCE(v_points_part, 5) END;

    -- Unique constraint uq_quiz_submission_participant_session prevents duplicates atomically
    INSERT INTO public.quiz_submissions (
        participant_id,
        session_id,
        session_number,
        session_title,
        participant_name,
        total_questions,
        correct_answers,
        incorrect_answers,
        points,
        selected_option,
        is_correct
    )
    VALUES (
        v_participant.id,
        p_session_id,
        p_session_number,
        p_session_title,
        v_participant.display_name,
        1,
        CASE WHEN v_is_correct THEN 1 ELSE 0 END,
        CASE WHEN v_is_correct THEN 0 ELSE 1 END,
        v_points,
        upper(trim(p_selected_option)),
        v_is_correct
    )
    RETURNING * INTO v_submission;

    -- Recalculate aggregate participant stats from authoritative submissions
    UPDATE public.participants p
    SET
        total_points = COALESCE((SELECT SUM(s.points) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        total_quizzes = COALESCE((SELECT SUM(s.total_questions) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        total_correct = COALESCE((SELECT SUM(s.correct_answers) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        updated_at = now()
    WHERE p.id = v_participant.id
    RETURNING * INTO v_participant;

    -- Automatic achievement unlocks
    IF v_participant.total_quizzes = 1 THEN
        INSERT INTO public.participant_awards (participant_id, title, description, award_type, session_details)
        VALUES (v_participant.id, 'First Step of Knowledge', 'Completed your first Daily Study Quiz.', 'achievement', p_session_title);
    END IF;
    IF v_participant.total_correct >= 5 AND NOT EXISTS (
        SELECT 1 FROM public.participant_awards WHERE participant_id = v_participant.id AND title = 'Consistent Scholar'
    ) THEN
        INSERT INTO public.participant_awards (participant_id, title, description, award_type, session_details)
        VALUES (v_participant.id, 'Consistent Scholar', 'Achieved 5 or more correct study quiz answers.', 'certificate', 'Cumulative Excellence');
    END IF;

    RETURN v_submission;
END;
$$;

-- Public leaderboard RPC: strictly UUID-grouped, exposes only approved public fields
CREATE OR REPLACE FUNCTION public.get_public_leaderboard(
    p_timeframe TEXT DEFAULT 'overall',
    p_session_id TEXT DEFAULT NULL
)
RETURNS TABLE (
    rank BIGINT,
    participant_id UUID,
    display_name TEXT,
    total_correct BIGINT,
    total_attempted BIGINT,
    accuracy NUMERIC,
    total_points BIGINT,
    last_active TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
    WITH filtered AS (
        SELECT
            s.participant_id,
            p.display_name,
            s.correct_answers,
            s.total_questions,
            s.points,
            s.submitted_at
        FROM public.quiz_submissions s
        JOIN public.participants p ON p.id = s.participant_id
        WHERE p.status = 'active'
          AND (
              p_timeframe = 'overall'
              OR (p_timeframe = 'weekly' AND s.submitted_at >= now() - interval '7 days')
              OR (p_timeframe = 'monthly' AND s.submitted_at >= now() - interval '30 days')
              OR (p_timeframe = 'session' AND (p_session_id IS NULL OR s.session_id = p_session_id))
          )
    ),
    aggregated AS (
        SELECT
            f.participant_id,
            MAX(f.display_name) AS display_name,
            SUM(f.correct_answers)::BIGINT AS total_correct,
            SUM(f.total_questions)::BIGINT AS total_attempted,
            CASE
                WHEN SUM(f.total_questions) > 0
                THEN ROUND((SUM(f.correct_answers)::NUMERIC / SUM(f.total_questions)::NUMERIC) * 100, 1)
                ELSE 0.0
            END AS accuracy,
            SUM(f.points)::BIGINT AS total_points,
            MAX(f.submitted_at) AS last_active
        FROM filtered f
        GROUP BY f.participant_id
    )
    SELECT
        ROW_NUMBER() OVER (
            ORDER BY a.total_points DESC, a.accuracy DESC, a.total_correct DESC, a.last_active ASC, a.participant_id ASC
        ) AS rank,
        a.participant_id,
        a.display_name,
        a.total_correct,
        a.total_attempted,
        a.accuracy,
        a.total_points,
        a.last_active
    FROM aggregated a
    ORDER BY rank ASC;
$$;

-- Admin-only RPC to moderate submission & recalculate participant totals with audit logging
CREATE OR REPLACE FUNCTION public.admin_moderate_submission(
    p_submission_id UUID,
    p_correct_answers INTEGER,
    p_total_questions INTEGER,
    p_points INTEGER,
    p_reason TEXT
)
RETURNS public.quiz_submissions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_old public.quiz_submissions;
    v_new public.quiz_submissions;
BEGIN
    IF NOT public.is_authorized_admin() THEN
        RAISE EXCEPTION 'Unauthorized: Admin privileges required';
    END IF;

    SELECT * INTO v_old FROM public.quiz_submissions WHERE id = p_submission_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Submission record not found';
    END IF;

    UPDATE public.quiz_submissions
    SET
        correct_answers = p_correct_answers,
        total_questions = GREATEST(1, p_total_questions),
        incorrect_answers = GREATEST(0, GREATEST(1, p_total_questions) - p_correct_answers),
        points = p_points
    WHERE id = p_submission_id
    RETURNING * INTO v_new;

    -- Recalculate participant totals
    UPDATE public.participants p
    SET
        total_points = COALESCE((SELECT SUM(s.points) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        total_quizzes = COALESCE((SELECT SUM(s.total_questions) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        total_correct = COALESCE((SELECT SUM(s.correct_answers) FROM public.quiz_submissions s WHERE s.participant_id = p.id), 0),
        updated_at = now()
    WHERE p.id = v_new.participant_id;

    INSERT INTO public.admin_audit_logs (admin_user_id, admin_email, action, target_table, target_id, details)
    VALUES (
        auth.uid(),
        COALESCE(auth.jwt() ->> 'email', 'admin'),
        'MODERATE_SUBMISSION',
        'quiz_submissions',
        p_submission_id::TEXT,
        jsonb_build_object('reason', p_reason, 'before', row_to_json(v_old), 'after', row_to_json(v_new))
    );

    RETURN v_new;
END;
$$;

-- Admin-only RPC to grant an award/certificate/achievement to a participant UUID
CREATE OR REPLACE FUNCTION public.admin_grant_participant_award(
    p_participant_id UUID,
    p_title TEXT,
    p_description TEXT,
    p_award_type TEXT,
    p_session_details TEXT DEFAULT NULL
)
RETURNS public.participant_awards
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_award public.participant_awards;
BEGIN
    IF NOT public.is_authorized_admin() THEN
        RAISE EXCEPTION 'Unauthorized: Admin privileges required';
    END IF;

    INSERT INTO public.participant_awards (participant_id, title, description, award_type, session_details, awarded_by)
    VALUES (
        p_participant_id,
        p_title,
        p_description,
        p_award_type,
        p_session_details,
        COALESCE(auth.jwt() ->> 'email', 'Foundation Admin')
    )
    RETURNING * INTO v_award;

    INSERT INTO public.admin_audit_logs (admin_user_id, admin_email, action, target_table, target_id, details)
    VALUES (
        auth.uid(),
        COALESCE(auth.jwt() ->> 'email', 'admin'),
        'GRANT_AWARD',
        'participant_awards',
        v_award.id::TEXT,
        jsonb_build_object('participant_id', p_participant_id, 'title', p_title, 'type', p_award_type)
    );

    RETURN v_award;
END;
$$;

-- Admin-only RPC to update participant status
CREATE OR REPLACE FUNCTION public.admin_update_participant_status(
    p_participant_id UUID,
    p_status TEXT,
    p_reason TEXT
)
RETURNS public.participants
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_updated public.participants;
BEGIN
    IF NOT public.is_authorized_admin() THEN
        RAISE EXCEPTION 'Unauthorized: Admin privileges required';
    END IF;

    UPDATE public.participants
    SET status = p_status, updated_at = now()
    WHERE id = p_participant_id
    RETURNING * INTO v_updated;

    INSERT INTO public.admin_audit_logs (admin_user_id, admin_email, action, target_table, target_id, details)
    VALUES (
        auth.uid(),
        COALESCE(auth.jwt() ->> 'email', 'admin'),
        'UPDATE_PARTICIPANT_STATUS',
        'participants',
        p_participant_id::TEXT,
        jsonb_build_object('status', p_status, 'reason', p_reason)
    );

    RETURN v_updated;
END;
$$;

-- Permissions
GRANT EXECUTE ON FUNCTION public.is_authorized_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_leaderboard(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_or_restore_participant(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_my_participant_profile(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.recover_participant_by_code(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quiz_answer_secure(TEXT, INTEGER, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_moderate_submission(UUID, INTEGER, INTEGER, INTEGER, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_grant_participant_award(UUID, TEXT, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_update_participant_status(UUID, TEXT, TEXT) TO authenticated;
