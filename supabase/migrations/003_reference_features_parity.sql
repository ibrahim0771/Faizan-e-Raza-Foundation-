-- Faizan-e-Raza Foundation Migration 003: Reference Website Feature Parity
-- Adds Daily Wazifa, Monthly Isale Sawab Dua, Book Quiz Sessions & Top-10 Winners,
-- Quiz Certificates, Welfare Funds & Transparency Ledger, and Published Q&A Replies.

-- ============================================================================
-- 1. DAILY WAZIFA, WAZIFA INTRODUCTION, COMPLETIONS & MONTHLY DUA
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.daily_wazifas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wazifa_date DATE UNIQUE NOT NULL,
    title TEXT NOT NULL DEFAULT 'Daily Wazifa',
    durood_text TEXT NOT NULL DEFAULT 'درود شریف',
    astaghfirullah_text TEXT NOT NULL DEFAULT 'أَسْتَغْفِرُ اللّٰهَ',
    ayatul_kursi_text TEXT NOT NULL DEFAULT 'آيَةُ الْكُرْسِيِّ',
    subhan_allahi_text TEXT NOT NULL DEFAULT 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    published_at TIMESTAMPTZ DEFAULT now(),
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.wazifa_introduction (
    singleton_key BOOLEAN PRIMARY KEY DEFAULT true CHECK (singleton_key = true),
    intro_text TEXT NOT NULL DEFAULT '',
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.wazifa_completions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wazifa_id UUID NOT NULL REFERENCES public.daily_wazifas(id) ON DELETE CASCADE,
    participant_id UUID REFERENCES public.participants(id) ON DELETE CASCADE,
    visitor_id TEXT NOT NULL,
    part_key TEXT NOT NULL CHECK (part_key IN ('durood', 'astaghfirullah', 'ayatul_kursi', 'subhan_allahi')),
    recitation_count INTEGER NOT NULL DEFAULT 1,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_wazifa_completion UNIQUE (wazifa_id, visitor_id, part_key)
);

CREATE TABLE IF NOT EXISTS public.monthly_isale_sawab_dua (
    singleton_key BOOLEAN PRIMARY KEY DEFAULT true CHECK (singleton_key = true),
    id UUID NOT NULL DEFAULT gen_random_uuid(),
    month_date DATE NOT NULL,
    title TEXT NOT NULL DEFAULT 'Mahana Isale Sawab',
    dua_text TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    ameen_count BIGINT NOT NULL DEFAULT 0,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.daily_wazifas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wazifa_introduction ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wazifa_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.monthly_isale_sawab_dua ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published daily wazifas" ON public.daily_wazifas;
CREATE POLICY "Public read published daily wazifas"
    ON public.daily_wazifas FOR SELECT TO anon, authenticated
    USING (status = 'published' OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins manage daily wazifas" ON public.daily_wazifas;
CREATE POLICY "Admins manage daily wazifas"
    ON public.daily_wazifas FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

DROP POLICY IF EXISTS "Public read wazifa intro" ON public.wazifa_introduction;
CREATE POLICY "Public read wazifa intro"
    ON public.wazifa_introduction FOR SELECT TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Admins manage wazifa intro" ON public.wazifa_introduction;
CREATE POLICY "Admins manage wazifa intro"
    ON public.wazifa_introduction FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins read wazifa completions" ON public.wazifa_completions;
CREATE POLICY "Admins read wazifa completions"
    ON public.wazifa_completions FOR SELECT TO authenticated
    USING (
        public.is_authorized_admin()
        OR EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Public read published monthly dua" ON public.monthly_isale_sawab_dua;
CREATE POLICY "Public read published monthly dua"
    ON public.monthly_isale_sawab_dua FOR SELECT TO anon, authenticated
    USING (status = 'published' OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins manage monthly dua" ON public.monthly_isale_sawab_dua;
CREATE POLICY "Admins manage monthly dua"
    ON public.monthly_isale_sawab_dua FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- RPC: Mark Wazifa recitation part complete cleanly (idempotent)
CREATE OR REPLACE FUNCTION public.mark_daily_wazifa_part(
    p_wazifa_id UUID,
    p_visitor_id TEXT,
    p_part_key TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_participant_id UUID;
    v_recitation INTEGER := 1;
BEGIN
    SELECT id INTO v_participant_id
    FROM public.participants
    WHERE auth_user_id = auth.uid()
    LIMIT 1;

    v_recitation := CASE
        WHEN p_part_key IN ('durood', 'astaghfirullah') THEN 11
        WHEN p_part_key = 'subhan_allahi' THEN 3
        ELSE 1
    END;

    INSERT INTO public.wazifa_completions (wazifa_id, participant_id, visitor_id, part_key, recitation_count)
    VALUES (p_wazifa_id, v_participant_id, COALESCE(NULLIF(trim(p_visitor_id), ''), v_participant_id::TEXT, 'anon'), p_part_key, v_recitation)
    ON CONFLICT (wazifa_id, visitor_id, part_key) DO NOTHING;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', true, 'already_completed', true);
    END IF;
    RETURN jsonb_build_object('success', true, 'already_completed', false);
END;
$$;

-- RPC: Increment Ameen count on published monthly dua
CREATE OR REPLACE FUNCTION public.increment_monthly_isale_sawab_ameen(p_dua_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_new_count BIGINT;
BEGIN
    UPDATE public.monthly_isale_sawab_dua
    SET ameen_count = ameen_count + 1
    WHERE id = p_dua_id AND status = 'published'
    RETURNING ameen_count INTO v_new_count;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Monthly dua is not currently active.');
    END IF;

    RETURN jsonb_build_object('success', true, 'ameen_count', v_new_count);
END;
$$;

-- ============================================================================
-- 2. BOOK QUIZ SESSIONS, TOP-10 WINNERS & PRINTABLE CERTIFICATES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.book_quiz_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    book_title TEXT NOT NULL,
    session_title TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'ended')),
    certificates_published BOOLEAN NOT NULL DEFAULT false,
    started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ended_at TIMESTAMPTZ,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.book_quiz_session_winners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES public.book_quiz_sessions(id) ON DELETE CASCADE,
    participant_id UUID REFERENCES public.participants(id) ON DELETE SET NULL,
    rank INTEGER NOT NULL,
    participant_name TEXT NOT NULL,
    book_title TEXT NOT NULL,
    correct_answers INTEGER NOT NULL DEFAULT 0,
    total_answers INTEGER NOT NULL DEFAULT 0,
    session_ended_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_book_session_winner_rank UNIQUE (session_id, rank)
);

CREATE TABLE IF NOT EXISTS public.quiz_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES public.book_quiz_sessions(id) ON DELETE SET NULL,
    winner_id UUID REFERENCES public.book_quiz_session_winners(id) ON DELETE SET NULL,
    participant_id UUID REFERENCES public.participants(id) ON DELETE SET NULL,
    participant_name TEXT NOT NULL,
    participant_name_ur TEXT DEFAULT '',
    book_name TEXT NOT NULL,
    rank TEXT NOT NULL,
    score INTEGER NOT NULL DEFAULT 0,
    total_questions INTEGER NOT NULL DEFAULT 0,
    certificate_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Link quiz_sessions optionally to a book_quiz_session
ALTER TABLE public.quiz_sessions
    ADD COLUMN IF NOT EXISTS book_session_id UUID REFERENCES public.book_quiz_sessions(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE public.book_quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.book_quiz_session_winners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read book quiz sessions" ON public.book_quiz_sessions;
CREATE POLICY "Public read book quiz sessions"
    ON public.book_quiz_sessions FOR SELECT TO anon, authenticated
    USING (status = 'active' OR certificates_published = true OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins manage book quiz sessions" ON public.book_quiz_sessions;
CREATE POLICY "Admins manage book quiz sessions"
    ON public.book_quiz_sessions FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins and published winners select" ON public.book_quiz_session_winners;
CREATE POLICY "Admins and published winners select"
    ON public.book_quiz_session_winners FOR SELECT TO anon, authenticated
    USING (
        public.is_authorized_admin()
        OR EXISTS (
            SELECT 1 FROM public.book_quiz_sessions s
            WHERE s.id = session_id AND s.certificates_published = true
        )
    );

DROP POLICY IF EXISTS "Admins manage book session winners" ON public.book_quiz_session_winners;
CREATE POLICY "Admins manage book session winners"
    ON public.book_quiz_session_winners FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

DROP POLICY IF EXISTS "Public read published certificates" ON public.quiz_certificates;
CREATE POLICY "Public read published certificates"
    ON public.quiz_certificates FOR SELECT TO anon, authenticated
    USING (
        status = 'published'
        OR public.is_authorized_admin()
        OR EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Admins manage certificates" ON public.quiz_certificates;
CREATE POLICY "Admins manage certificates"
    ON public.quiz_certificates FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- ============================================================================
-- 3. WELFARE FUNDS & TRANSPARENCY LEDGER + ACTIVITIES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.welfare_fund_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entry_type TEXT NOT NULL CHECK (entry_type IN ('received', 'utilized')),
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
    note TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.welfare_fund_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published welfare funds" ON public.welfare_fund_entries;
CREATE POLICY "Public read published welfare funds"
    ON public.welfare_fund_entries FOR SELECT TO anon, authenticated
    USING (status = 'published' OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins manage welfare funds" ON public.welfare_fund_entries;
CREATE POLICY "Admins manage welfare funds"
    ON public.welfare_fund_entries FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- ============================================================================
-- 4. PUBLISHED Q&A REPLIES (TEXT + AUDIO ANSWER)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.published_qa_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_name TEXT NOT NULL DEFAULT 'Anonymous',
    contact TEXT DEFAULT '',
    question TEXT NOT NULL,
    answer TEXT,
    answer_audio_url TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.published_qa_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a question" ON public.published_qa_items;
CREATE POLICY "Anyone can submit a question"
    ON public.published_qa_items FOR INSERT TO anon, authenticated
    WITH CHECK (status = 'pending');

DROP POLICY IF EXISTS "Public read published QA answers" ON public.published_qa_items;
CREATE POLICY "Public read published QA answers"
    ON public.published_qa_items FOR SELECT TO anon, authenticated
    USING (status = 'published' OR public.is_authorized_admin());

DROP POLICY IF EXISTS "Admins manage all QA items" ON public.published_qa_items;
CREATE POLICY "Admins manage all QA items"
    ON public.published_qa_items FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

-- Storage bucket for general foundation media (audio answers, welfare photos)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('foundation-media', 'foundation-media', true, 52428800, ARRAY['image/jpeg', 'image/png', 'image/webp', 'audio/mpeg', 'audio/mp4', 'audio/ogg', 'audio/wav'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public view foundation media" ON storage.objects;
CREATE POLICY "Public view foundation media"
    ON storage.objects FOR SELECT TO anon, authenticated
    USING (bucket_id = 'foundation-media');

DROP POLICY IF EXISTS "Authorized admins manage foundation media insert" ON storage.objects;
CREATE POLICY "Authorized admins manage foundation media insert"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'foundation-media' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Authorized admins manage foundation media delete" ON storage.objects;
CREATE POLICY "Authorized admins manage foundation media delete"
    ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'foundation-media' AND public.is_authorized_admin());

GRANT EXECUTE ON FUNCTION public.mark_daily_wazifa_part(UUID, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_monthly_isale_sawab_ameen(UUID) TO anon, authenticated;
