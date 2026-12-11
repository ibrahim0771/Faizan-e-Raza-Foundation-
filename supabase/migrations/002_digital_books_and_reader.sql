-- Faizan-e-Raza Foundation Migration 002: Digital Book Library & In-App PDF Reader
-- Adds public.books, public.reading_progress, signed URL Storage buckets ('books', 'book-covers'), and RLS policies.

CREATE TABLE IF NOT EXISTS public.books (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    author TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Curriculum',
    language TEXT NOT NULL DEFAULT 'ur' CHECK (language IN ('en', 'ur', 'ar', 'hi')),
    pages_count TEXT NOT NULL DEFAULT '',
    total_pages INTEGER NOT NULL DEFAULT 0,
    current_study_pages TEXT DEFAULT '',
    pdf_storage_path TEXT DEFAULT '',
    cover_storage_path TEXT DEFAULT '',
    cover_url TEXT DEFAULT '',
    external_pdf_url TEXT DEFAULT '',
    file_size_bytes BIGINT DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_books_published ON public.books(is_published, is_featured, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_books_language_category ON public.books(language, category);

ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published books" ON public.books;
CREATE POLICY "Public can read published books"
    ON public.books FOR SELECT TO anon, authenticated
    USING (is_published = true);

DROP POLICY IF EXISTS "Admins manage all books" ON public.books;
CREATE POLICY "Admins manage all books"
    ON public.books FOR ALL TO authenticated
    USING (public.is_authorized_admin())
    WITH CHECK (public.is_authorized_admin());

CREATE TABLE IF NOT EXISTS public.reading_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES public.participants(id) ON DELETE CASCADE,
    book_id UUID NOT NULL REFERENCES public.books(id) ON DELETE CASCADE,
    last_page INTEGER NOT NULL DEFAULT 1 CHECK (last_page >= 1),
    total_pages INTEGER NOT NULL DEFAULT 1 CHECK (total_pages >= 1),
    bookmarks INTEGER[] NOT NULL DEFAULT '{}'::INTEGER[],
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_reading_progress_participant_book UNIQUE (participant_id, book_id)
);

CREATE INDEX IF NOT EXISTS idx_reading_progress_participant ON public.reading_progress(participant_id, updated_at DESC);

ALTER TABLE public.reading_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Participants read own reading progress" ON public.reading_progress;
CREATE POLICY "Participants read own reading progress"
    ON public.reading_progress FOR SELECT TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
        OR public.is_authorized_admin()
    );

DROP POLICY IF EXISTS "Participants insert own reading progress" ON public.reading_progress;
CREATE POLICY "Participants insert own reading progress"
    ON public.reading_progress FOR INSERT TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Participants update own reading progress" ON public.reading_progress;
CREATE POLICY "Participants update own reading progress"
    ON public.reading_progress FOR UPDATE TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.participants p
            WHERE p.id = participant_id AND p.auth_user_id = auth.uid()
        )
    );

CREATE OR REPLACE FUNCTION public.upsert_reading_progress(
    p_book_id UUID,
    p_last_page INTEGER,
    p_total_pages INTEGER,
    p_bookmarks INTEGER[]
)
RETURNS public.reading_progress
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_participant_id UUID;
    v_row public.reading_progress;
BEGIN
    SELECT id INTO v_participant_id
    FROM public.participants
    WHERE auth_user_id = auth.uid()
    LIMIT 1;

    IF v_participant_id IS NULL THEN
        RAISE EXCEPTION 'Participant identity not registered';
    END IF;

    INSERT INTO public.reading_progress (participant_id, book_id, last_page, total_pages, bookmarks, updated_at)
    VALUES (
        v_participant_id,
        p_book_id,
        GREATEST(1, COALESCE(p_last_page, 1)),
        GREATEST(1, COALESCE(p_total_pages, 1)),
        COALESCE(p_bookmarks, '{}'::INTEGER[]),
        now()
    )
    ON CONFLICT (participant_id, book_id) DO UPDATE SET
        last_page = GREATEST(1, EXCLUDED.last_page),
        total_pages = GREATEST(1, EXCLUDED.total_pages),
        bookmarks = EXCLUDED.bookmarks,
        updated_at = now()
    RETURNING * INTO v_row;

    RETURN v_row;
END;
$$;

GRANT EXECUTE ON FUNCTION public.upsert_reading_progress(UUID, INTEGER, INTEGER, INTEGER[]) TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
    ('books', 'books', false, 104857600, ARRAY['application/pdf']),
    ('book-covers', 'book-covers', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Authorized admins upload books PDF" ON storage.objects;
CREATE POLICY "Authorized admins upload books PDF"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'books' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Authorized admins update books PDF" ON storage.objects;
CREATE POLICY "Authorized admins update books PDF"
    ON storage.objects FOR UPDATE TO authenticated
    USING (bucket_id = 'books' AND public.is_authorized_admin())
    WITH CHECK (bucket_id = 'books' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Authorized admins delete books PDF" ON storage.objects;
CREATE POLICY "Authorized admins delete books PDF"
    ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'books' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Read published book PDFs or admin read all" ON storage.objects;
CREATE POLICY "Read published book PDFs or admin read all"
    ON storage.objects FOR SELECT TO anon, authenticated
    USING (
        bucket_id = 'books'
        AND (
            public.is_authorized_admin()
            OR EXISTS (
                SELECT 1 FROM public.books b
                WHERE b.pdf_storage_path = name AND b.is_published = true
            )
        )
    );

DROP POLICY IF EXISTS "Public view book covers" ON storage.objects;
CREATE POLICY "Public view book covers"
    ON storage.objects FOR SELECT TO anon, authenticated
    USING (bucket_id = 'book-covers');

DROP POLICY IF EXISTS "Authorized admins manage book covers insert" ON storage.objects;
CREATE POLICY "Authorized admins manage book covers insert"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'book-covers' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Authorized admins manage book covers update" ON storage.objects;
CREATE POLICY "Authorized admins manage book covers update"
    ON storage.objects FOR UPDATE TO authenticated
    USING (bucket_id = 'book-covers' AND public.is_authorized_admin())
    WITH CHECK (bucket_id = 'book-covers' AND public.is_authorized_admin());

DROP POLICY IF EXISTS "Authorized admins manage book covers delete" ON storage.objects;
CREATE POLICY "Authorized admins manage book covers delete"
    ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'book-covers' AND public.is_authorized_admin());
