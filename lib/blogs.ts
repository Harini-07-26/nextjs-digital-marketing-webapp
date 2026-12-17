import { createClient } from '@/lib/supabse/server';
import { blogPosts, type BlogContent, type BlogPost } from '@/src/data/blogs';

const DEFAULT_BLOG_IMAGE = '/blogs/ai_powered_digital_marketing_10_strategies_for_2027.jpg';

interface DbBlogRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: unknown;
  cover_image_url: string | null;
  status: string;
  published_at: string | null;
  created_at: string | null;
  tags?: string[] | null;
  category_name?: string | null;
  author_name?: string | null;
  author_id?: string | null;
  profiles?: { full_name?: string | null } | Array<{ full_name?: string | null }> | null;
  blog_categories?: { name?: string | null } | Array<{ name?: string | null }> | null;
}

function formatReadableDate(iso: string | null | undefined): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

function estimateReadTime(content: BlogContent, excerpt: string): string {
  const paragraphText = content.paragraphs
    .map((p) => (typeof p === 'string' ? p : p.text))
    .join(' ');
  const sectionText = (content.sections || [])
    .map((s) => `${s.heading} ${s.body.map((b) => (typeof b === 'string' ? b : 'text' in b ? b.text : '')).join(' ')}`)
    .join(' ');
  const words = `${excerpt} ${paragraphText} ${sectionText}`.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function mapDbBlogToPost(row: DbBlogRow): BlogPost {
  const rawContent = (row.content && typeof row.content === 'object' ? row.content : {}) as Record<string, unknown>;

  const rawParagraphs = Array.isArray(rawContent.paragraphs)
    ? rawContent.paragraphs
    : typeof rawContent.description === 'string'
      ? rawContent.description
          .split(/\n{2,}|\n/)
          .map((s) => s.trim())
          .filter(Boolean)
      : row.excerpt
        ? [row.excerpt]
        : [];

  const content: BlogContent = {
    paragraphs: rawParagraphs as BlogContent['paragraphs'],
    sections: Array.isArray(rawContent.sections) ? (rawContent.sections as BlogContent['sections']) : undefined
  };

  const profileEntry = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;
  const categoryEntry = Array.isArray(row.blog_categories) ? row.blog_categories[0] : row.blog_categories;

  const contentTags = Array.isArray(rawContent.tags)
    ? rawContent.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
    : [];
  const columnTags = Array.isArray(row.tags)
    ? row.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
    : [];
  const tags = columnTags.length > 0 ? columnTags : contentTags;

  const author =
    row.author_name?.trim() ||
    profileEntry?.full_name?.trim() ||
    (typeof rawContent.authorName === 'string' && rawContent.authorName.trim()) ||
    'GrowthVoice Author';

  const category =
    categoryEntry?.name?.trim() ||
    row.category_name?.trim() ||
    (typeof rawContent.category === 'string' && rawContent.category.trim()) ||
    'Digital Marketing';

  const excerpt =
    row.excerpt?.trim() ||
    (typeof rawParagraphs[0] === 'string'
      ? rawParagraphs[0]
      : rawParagraphs[0] && typeof rawParagraphs[0] === 'object' && 'text' in rawParagraphs[0]
        ? String(rawParagraphs[0].text)
        : row.title);

  const readTime =
    typeof rawContent.readTime === 'string' && rawContent.readTime.trim()
      ? rawContent.readTime
      : estimateReadTime(content, excerpt);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    author,
    date: formatReadableDate(row.published_at || row.created_at),
    image: row.cover_image_url?.trim() || DEFAULT_BLOG_IMAGE,
    commentsCount: 0,
    category,
    readTime,
    excerpt,
    tags,
    isDbPost: true,
    content
  };
}

export async function fetchPublishedDbBlogs(): Promise<BlogPost[]> {
  try {
    const supabase = await createClient();

    // Query without joining profiles directly so profiles remains strictly private via RLS
    let { data, error } = await supabase
      .from('blogs')
      .select(
        'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, tags, category_name, author_name, author_id, blog_categories(name)'
      )
      .eq('status', 'published')
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false });

    // Fallback to base columns if optional columns were not yet added
    if (error && (error.code === '42703' || error.code === 'PGRST204' || error.message.toLowerCase().includes('column'))) {
      const fallback = await supabase
        .from('blogs')
        .select(
          'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, author_id, blog_categories(name)'
        )
        .eq('status', 'published')
        .order('published_at', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false });

      data = fallback.data as typeof data;
      error = fallback.error;
    }

    if (error || !data) {
      if (error) {
        console.error('Error fetching Supabase blogs:', error.message);
      }
      return [];
    }

    return (data as unknown as DbBlogRow[]).map(mapDbBlogToPost);
  } catch (err) {
    console.error('Unexpected error fetching Supabase blogs:', err);
    return [];
  }
}

export async function getAllBlogs(): Promise<BlogPost[]> {
  const dbBlogs = await fetchPublishedDbBlogs();
  const dbSlugs = new Set(dbBlogs.map((b) => b.slug));
  const staticRemainder = blogPosts.filter((b) => !dbSlugs.has(b.slug));
  return [...dbBlogs, ...staticRemainder];
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  try {
    const supabase = await createClient();

    let { data, error } = await supabase
      .from('blogs')
      .select(
        'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, tags, category_name, author_name, author_id, blog_categories(name)'
      )
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error && (error.code === '42703' || error.code === 'PGRST204' || error.message.toLowerCase().includes('column'))) {
      const fallback = await supabase
        .from('blogs')
        .select(
          'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, author_id, blog_categories(name)'
        )
        .eq('slug', slug)
        .eq('status', 'published')
        .maybeSingle();

      data = fallback.data as typeof data;
      error = fallback.error;
    }

    if (!error && data) {
      return mapDbBlogToPost(data as unknown as DbBlogRow);
    }
  } catch (err) {
    console.error('Error fetching blog by slug from Supabase:', err);
  }

  return blogPosts.find((p) => p.slug === slug);
}
