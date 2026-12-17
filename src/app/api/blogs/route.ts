import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { createClient } from '@/lib/supabse/server';
import { getAuthenticatedUser } from '@/lib/auth';
import { getAllBlogs, mapDbBlogToPost } from '@/lib/blogs';
import { verifySameOrigin } from '@/lib/security';

const DEFAULT_BLOG_IMAGE = '/blogs/ai_powered_digital_marketing_10_strategies_for_2027.jpg';
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || 'blog-post'}-${suffix}`;
}

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return Array.from(new Set(raw.map((t) => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)));
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parseTags(parsed);
        }
      } catch {
        // Fallback to comma split
      }
    }
    return Array.from(
      new Set(
        trimmed
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      )
    );
  }
  return [];
}

async function persistUploadedImage(file: File, slug: string): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Please upload a valid image file (JPG, PNG, WebP, or GIF).');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image size must be 5MB or smaller.');
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const ext =
    file.name
      .split('.')
      .pop()
      ?.toLowerCase()
      .replace(/[^a-z0-9]/g, '') || 'png';
  const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'png';
  const fileName = `${slug}.${safeExt}`;

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'blogs');
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);
    return `/uploads/blogs/${fileName}`;
  } catch {
    // Fallback to base64 data URL on read-only filesystems
    return `data:${file.type};base64,${buffer.toString('base64')}`;
  }
}

export async function GET() {
  try {
    const posts = await getAllBlogs();
    return NextResponse.json({ posts });
  } catch (err) {
    console.error('Error loading blogs:', err);
    return NextResponse.json({ error: 'Failed to load blogs.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden request origin.' }, { status: 403 });
  }

  try {
    const supabase = await createClient();
    const user = await getAuthenticatedUser(supabase);

    if (!user) {
      return NextResponse.json({ error: 'Please log in to publish a blog.' }, { status: 401 });
    }

    if (!user.isAdmin || !user.canCreateBlog) {
      return NextResponse.json(
        { error: 'Only the authorized administrator can publish blogs.' },
        { status: 403 }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let title = '';
    let description = '';
    let category = 'Digital Marketing';
    let tags: string[] = [];
    let imageUrl = '';
    let imageFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      title = String(formData.get('title') || '').trim();
      description = String(formData.get('description') || '').trim();
      category = String(formData.get('category') || 'Digital Marketing').trim() || 'Digital Marketing';
      tags = parseTags(formData.get('tags'));
      imageUrl = String(formData.get('imageUrl') || '').trim();
      const fileEntry = formData.get('imageFile');
      if (fileEntry && typeof fileEntry === 'object' && 'arrayBuffer' in fileEntry && fileEntry.size > 0) {
        imageFile = fileEntry as File;
      }
    } else {
      const body = await request.json();
      title = typeof body.title === 'string' ? body.title.trim() : '';
      description = typeof body.description === 'string' ? body.description.trim() : '';
      category = typeof body.category === 'string' && body.category.trim() ? body.category.trim() : 'Digital Marketing';
      tags = parseTags(body.tags);
      imageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : '';
    }

    if (title.length < 3) {
      return NextResponse.json({ error: 'Blog title must be at least 3 characters.' }, { status: 400 });
    }
    if (description.length < 10) {
      return NextResponse.json({ error: 'Blog description must be at least 10 characters.' }, { status: 400 });
    }

    const slug = slugifyTitle(title);

    let coverImageUrl = DEFAULT_BLOG_IMAGE;
    if (imageFile) {
      try {
        coverImageUrl = await persistUploadedImage(imageFile, slug);
      } catch (imgErr) {
        return NextResponse.json(
          { error: imgErr instanceof Error ? imgErr.message : 'Invalid image upload.' },
          { status: 400 }
        );
      }
    } else if (imageUrl) {
      if (
        imageUrl.startsWith('https://') ||
        imageUrl.startsWith('http://') ||
        imageUrl.startsWith('/') ||
        imageUrl.startsWith('data:image/')
      ) {
        coverImageUrl = imageUrl;
      } else {
        return NextResponse.json(
          { error: 'Please provide a valid image URL starting with https:// or /.' },
          { status: 400 }
        );
      }
    }

    const paragraphs = description
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const plainSummary = paragraphs[0] || description;
    const excerpt = plainSummary.length > 180 ? `${plainSummary.slice(0, 177).trim()}...` : plainSummary;

    const wordCount = description.split(/\s+/).filter(Boolean).length;
    const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    const contentPayload = {
      paragraphs: paragraphs.length > 0 ? paragraphs : [description],
      tags,
      category,
      readTime,
      authorName: user.fullName
    };

    const publishedAt = new Date().toISOString();

    // Try resolving or creating category in blog_categories (best-effort)
    let categoryId: string | null = null;
    const categorySlug = category
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    if (categorySlug) {
      const { data: existingCat } = await supabase
        .from('blog_categories')
        .select('id')
        .eq('slug', categorySlug)
        .maybeSingle();

      if (existingCat?.id) {
        categoryId = existingCat.id;
      } else {
        const { data: newCat } = await supabase
          .from('blog_categories')
          .insert({ name: category, slug: categorySlug })
          .select('id')
          .maybeSingle();
        if (newCat?.id) {
          categoryId = newCat.id;
        }
      }
    }

    const baseRow = {
      title,
      slug,
      excerpt,
      content: contentPayload,
      cover_image_url: coverImageUrl,
      category_id: categoryId,
      author_id: user.id,
      status: 'published',
      meta_title: title,
      meta_description: excerpt,
      published_at: publishedAt
    };

    let { data: inserted, error: insertError } = await supabase
      .from('blogs')
      .insert({
        ...baseRow,
        tags,
        category_name: category,
        author_name: user.fullName
      })
      .select(
        'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, tags, category_name, author_name, author_id'
      )
      .single();

    // Fallback if optional tags / category_name columns are not in DB yet
    if (
      insertError &&
      (insertError.code === '42703' ||
        insertError.code === 'PGRST204' ||
        insertError.message.toLowerCase().includes('column'))
    ) {
      const fallback = await supabase
        .from('blogs')
        .insert(baseRow)
        .select('id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, author_id')
        .single();
      inserted = fallback.data as typeof inserted;
      insertError = fallback.error;
    }

    if (insertError || !inserted) {
      console.error('Failed to publish blog:', insertError);
      const isPermErr =
        insertError?.code === '42501' ||
        (insertError?.message || '').toLowerCase().includes('permission denied') ||
        (insertError?.message || '').toLowerCase().includes('row-level security');
      return NextResponse.json(
        {
          error: isPermErr
            ? 'Database permission denied for table blogs. Please run the latest data.sql (Sections 9–11) in your Supabase SQL Editor.'
            : insertError?.message || 'Could not publish blog to Supabase.'
        },
        { status: isPermErr ? 403 : 500 }
      );
    }

    const post = mapDbBlogToPost({
      ...(inserted as Record<string, unknown>),
      author_name: user.fullName,
      blog_categories: { name: category }
    } as Parameters<typeof mapDbBlogToPost>[0]);

    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    console.error('Blog publish error:', err);
    return NextResponse.json({ error: 'Failed to publish blog.' }, { status: 500 });
  }
}
