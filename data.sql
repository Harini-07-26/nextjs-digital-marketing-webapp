
-- =========================================
-- 1. PROFILES
-- =========================================

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,
    full_name TEXT,
    avatar_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- 2. ROLES
-- =========================================

CREATE TABLE IF NOT EXISTS public.roles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    description TEXT
);

INSERT INTO public.roles (name, description)
VALUES
('admin', 'Full application access'),
('editor', 'Manage and publish blogs'),
('author', 'Create and manage own drafts')
ON CONFLICT (name) DO NOTHING;

-- =========================================
-- 3. PERMISSIONS
-- =========================================

CREATE TABLE IF NOT EXISTS public.permissions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    description TEXT
);

INSERT INTO public.permissions (name, description)
VALUES
('blog.create', 'Create blogs'),
('blog.read', 'Read blogs'),
('blog.update', 'Update blogs'),
('blog.delete', 'Delete blogs'),
('blog.publish', 'Publish blogs'),
('user.manage', 'Manage users and roles')
ON CONFLICT (name) DO NOTHING;

-- =========================================
-- 4. USER ROLES
-- =========================================

CREATE TABLE IF NOT EXISTS public.user_roles (
    user_id UUID REFERENCES public.profiles(id)
        ON DELETE CASCADE,
    role_id BIGINT REFERENCES public.roles(id)
        ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, role_id)
);

-- =========================================
-- 5. ROLE PERMISSIONS
-- =========================================

CREATE TABLE IF NOT EXISTS public.role_permissions (
    role_id BIGINT REFERENCES public.roles(id)
        ON DELETE CASCADE,
    permission_id BIGINT REFERENCES public.permissions(id)
        ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

-- Give admin every permission
INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM public.roles r
CROSS JOIN public.permissions p
WHERE r.name = 'admin'
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Editor permissions
INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM public.roles r
JOIN public.permissions p
    ON p.name IN (
        'blog.create',
        'blog.read',
        'blog.update',
        'blog.delete',
        'blog.publish'
    )
WHERE r.name = 'editor'
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Author permissions
INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM public.roles r
JOIN public.permissions p
    ON p.name IN (
        'blog.create',
        'blog.read',
        'blog.update'
    )
WHERE r.name = 'author'
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- =========================================
-- 6. BLOG CATEGORIES
-- =========================================

CREATE TABLE IF NOT EXISTS public.blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- 7. BLOGS
-- =========================================

CREATE TABLE IF NOT EXISTS public.blogs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt TEXT,
    content JSONB NOT NULL DEFAULT '{}'::jsonb,

    cover_image_url TEXT,

    category_id UUID REFERENCES public.blog_categories(id)
        ON DELETE SET NULL,

    author_id UUID REFERENCES public.profiles(id)
        ON DELETE SET NULL,

    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),

    meta_title TEXT,
    meta_description TEXT,

    published_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- 8. INDEXES
-- =========================================

CREATE INDEX IF NOT EXISTS blogs_status_idx
ON public.blogs(status);

CREATE INDEX IF NOT EXISTS blogs_author_id_idx
ON public.blogs(author_id);

CREATE INDEX IF NOT EXISTS blogs_category_id_idx
ON public.blogs(category_id);

CREATE INDEX IF NOT EXISTS blogs_published_at_idx
ON public.blogs(published_at DESC);

-- =========================================
-- 9. APP AUTH, ENCRYPTION & BLOG EXTENSIONS (IDEMPOTENT)
-- =========================================

-- Add encrypted PII & protected password_hash fields to profiles
ALTER TABLE public.profiles
    ADD COLUMN IF NOT EXISTS password_hash TEXT,
    ADD COLUMN IF NOT EXISTS encrypted_email TEXT,
    ADD COLUMN IF NOT EXISTS encrypted_contact_number TEXT,
    ADD COLUMN IF NOT EXISTS email_hash TEXT;

CREATE INDEX IF NOT EXISTS profiles_email_hash_idx
ON public.profiles(email_hash);

-- Add tags, category_name, and public author_name to blogs
-- (author_name keeps profiles strictly private from anon queries)
ALTER TABLE public.blogs
    ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}',
    ADD COLUMN IF NOT EXISTS category_name TEXT,
    ADD COLUMN IF NOT EXISTS author_name TEXT;

-- Trigger function: create profile and assign 'admin' role strictly to authorized admin email
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    admin_role_id BIGINT;
BEGIN
    INSERT INTO public.profiles (id, full_name, encrypted_contact_number, is_active)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data ->> 'full_name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data ->> 'encrypted_contact_number',
        TRUE
    )
    ON CONFLICT (id) DO UPDATE
    SET
        full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        encrypted_contact_number = COALESCE(
            EXCLUDED.encrypted_contact_number,
            public.profiles.encrypted_contact_number
        ),
        updated_at = NOW();

    IF lower(COALESCE(NEW.email, '')) = 'harithangavel26@gmail.com' THEN
        SELECT id INTO admin_role_id
        FROM public.roles
        WHERE name = 'admin'
        LIMIT 1;

        IF admin_role_id IS NOT NULL THEN
            INSERT INTO public.user_roles (user_id, role_id)
            VALUES (NEW.id, admin_role_id)
            ON CONFLICT (user_id, role_id) DO NOTHING;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================
-- 10. GRANTS & ROW LEVEL SECURITY (TOP-LEVEL DATA PROTECTION)
-- =========================================

-- Grant schema usage to PostgREST roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Grant table privileges required before RLS policies are evaluated
GRANT SELECT ON public.blogs, public.blog_categories TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.blogs, public.blog_categories TO authenticated;

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT ON public.user_roles TO authenticated;
GRANT SELECT ON public.roles, public.permissions, public.role_permissions TO authenticated;

-- Lock down profiles: anonymous users cannot query profiles at all;
-- authenticated users can only read/write their own profile row.
REVOKE ALL ON public.profiles FROM anon;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
    ON public.profiles FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Lock down roles, permissions, role_permissions, and user_roles
REVOKE ALL ON public.user_roles FROM anon;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "user_roles_select_own" ON public.user_roles;
CREATE POLICY "user_roles_select_own"
    ON public.user_roles FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "user_roles_insert_non_admin_own" ON public.user_roles;

REVOKE ALL ON public.roles FROM anon;
REVOKE ALL ON public.permissions FROM anon;
REVOKE ALL ON public.role_permissions FROM anon;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "roles_select_authenticated" ON public.roles;
CREATE POLICY "roles_select_authenticated"
    ON public.roles FOR SELECT
    TO authenticated
    USING (TRUE);

DROP POLICY IF EXISTS "permissions_select_authenticated" ON public.permissions;
CREATE POLICY "permissions_select_authenticated"
    ON public.permissions FOR SELECT
    TO authenticated
    USING (TRUE);

DROP POLICY IF EXISTS "role_permissions_select_authenticated" ON public.role_permissions;
CREATE POLICY "role_permissions_select_authenticated"
    ON public.role_permissions FOR SELECT
    TO authenticated
    USING (TRUE);

-- Blog categories RLS
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "blog_categories_select_all" ON public.blog_categories;
CREATE POLICY "blog_categories_select_all"
    ON public.blog_categories FOR SELECT
    USING (TRUE);

DROP POLICY IF EXISTS "blog_categories_insert_creator" ON public.blog_categories;
CREATE POLICY "blog_categories_insert_creator"
    ON public.blog_categories FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1
            FROM public.user_roles ur
            JOIN public.role_permissions rp ON rp.role_id = ur.role_id
            JOIN public.permissions p ON p.id = rp.permission_id
            WHERE ur.user_id = auth.uid() AND p.name = 'blog.create'
        )
    );

-- Blogs RLS: public sees only published posts; creators require blog.create permission
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "blogs_select_published_or_author" ON public.blogs;
CREATE POLICY "blogs_select_published_or_author"
    ON public.blogs FOR SELECT
    USING (status = 'published' OR auth.uid() = author_id);

DROP POLICY IF EXISTS "blogs_insert_with_permission" ON public.blogs;
CREATE POLICY "blogs_insert_with_permission"
    ON public.blogs FOR INSERT
    TO authenticated
    WITH CHECK (
        auth.uid() = author_id
        AND EXISTS (
            SELECT 1
            FROM public.user_roles ur
            JOIN public.role_permissions rp ON rp.role_id = ur.role_id
            JOIN public.permissions p ON p.id = rp.permission_id
            WHERE ur.user_id = auth.uid() AND p.name = 'blog.create'
        )
    );

DROP POLICY IF EXISTS "blogs_update_own" ON public.blogs;
CREATE POLICY "blogs_update_own"
    ON public.blogs FOR UPDATE
    TO authenticated
    USING (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1
            FROM public.user_roles ur
            JOIN public.roles r ON r.id = ur.role_id
            WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        )
    )
    WITH CHECK (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1
            FROM public.user_roles ur
            JOIN public.roles r ON r.id = ur.role_id
            WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        )
    );

DROP POLICY IF EXISTS "blogs_delete_own" ON public.blogs;
CREATE POLICY "blogs_delete_own"
    ON public.blogs FOR DELETE
    TO authenticated
    USING (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1
            FROM public.user_roles ur
            JOIN public.roles r ON r.id = ur.role_id
            WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        )
    );

-- =========================================
-- 11. BACKFILL ADMIN USER & SEED BLOG CATEGORIES
-- =========================================

-- Backfill profiles & assign 'admin' role strictly to harithangavel26@gmail.com
INSERT INTO public.profiles (id, full_name, encrypted_contact_number, is_active)
SELECT
    u.id,
    COALESCE(u.raw_user_meta_data ->> 'full_name', split_part(u.email, '@', 1)),
    u.raw_user_meta_data ->> 'encrypted_contact_number',
    TRUE
FROM auth.users u
WHERE lower(u.email) = 'harithangavel26@gmail.com'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.user_roles (user_id, role_id)
SELECT p.id, r.id
FROM public.profiles p
JOIN auth.users u ON u.id = p.id
CROSS JOIN public.roles r
WHERE lower(u.email) = 'harithangavel26@gmail.com'
  AND r.name = 'admin'
ON CONFLICT (user_id, role_id) DO NOTHING;

-- Seed default blog categories so blog_categories is populated
INSERT INTO public.blog_categories (name, slug)
VALUES
('Digital Marketing', 'digital-marketing'),
('SEO Strategy', 'seo-strategy'),
('AI Marketing', 'ai-marketing'),
('Content Marketing', 'content-marketing'),
('Social Media', 'social-media'),
('PPC Advertising', 'ppc-advertising')
ON CONFLICT (slug) DO NOTHING;
