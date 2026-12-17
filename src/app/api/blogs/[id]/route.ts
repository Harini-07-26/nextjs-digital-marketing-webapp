import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { createClient } from '@/lib/supabse/server';
import { getAuthenticatedUser } from '@/lib/auth';
import { mapDbBlogToPost } from '@/lib/blogs';
import { verifySameOrigin } from '@/lib/security';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif'
]);

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return Array.from(
      new Set(raw.map((t) => (typeof t === 'string' ? t.trim() : '')).filter(Boolean))
    );
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parseTags(parsed);
      } catch {
        // Fallback to comma split
      }
    }
    return Array.from(new Set(trimmed.split(',').map((t) => t.trim()).filter(Boolean)));
  }
  return [];
}

async function persistUploadedImage(file: File, id: string): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Please upload a valid image file (JPG, PNG, WebP, or GIF).');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image size must be 5MB or smaller.');
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
  const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'png';
  const fileName = `blog-${id}-${Date.now()}.${safeExt}`;

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'blogs');
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);
    return `/uploads/blogs/${fileName}`;
  } catch {
    return `data:${file.type};base64,${buffer.toString('base64')}`;
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden request origin.' }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const supabase = await createClient();
    const user = await getAuthenticatedUser(supabase);

    if (!user) {
      return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
    }
    if (!user.isAdmin || !user.canManageBlogs) {
      return NextResponse.json(
        { error: 'Only the authorized administrator can edit blogs.' },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const title = String(formData.get('title') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const category = String(formData.get('category') || 'Digital Marketing').trim() || 'Digital Marketing';
    const tags = parseTags(formData.get('tags'));
    const imageUrl = String(formData.get('imageUrl') || '').trim();
    const fileEntry = formData.get('imageFile');
    const imageFile =
      fileEntry && typeof fileEntry === 'object' && 'arrayBuffer' in fileEntry && fileEntry.size > 0
        ? (fileEntry as File)
        : null;

    if (title.length < 3) {
      return NextResponse.json({ error: 'Blog title must be at least 3 characters.' }, { status: 400 });
    }
    if (description.length < 10) {
      return NextResponse.json({ error: 'Blog description must be at least 10 characters.' }, { status: 400 });
    }

    let coverImageUrl: string | undefined;
    if (imageFile) {
      coverImageUrl = await persistUploadedImage(imageFile, id);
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
    const excerpt =
      plainSummary.length > 180 ? `${plainSummary.slice(0, 177).trim()}...` : plainSummary;
    const wordCount = description.split(/\s+/).filter(Boolean).length;
    const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    const contentPayload = {
      paragraphs: paragraphs.length > 0 ? paragraphs : [description],
      tags,
      category,
      readTime,
      authorName: user.fullName
    };

    const updatePayload: Record<string, unknown> = {
      title,
      excerpt,
      content: contentPayload,
      meta_title: title,
      meta_description: excerpt,
      tags,
      category_name: category,
      author_name: user.fullName,
      updated_at: new Date().toISOString()
    };
    if (coverImageUrl) {
      updatePayload.cover_image_url = coverImageUrl;
    }

    const { data: updated, error: updateErr } = await supabase
      .from('blogs')
      .update(updatePayload)
      .eq('id', id)
      .select(
        'id, title, slug, excerpt, content, cover_image_url, status, published_at, created_at, tags, category_name, author_name, author_id'
      )
      .single();

    if (updateErr || !updated) {
      return NextResponse.json(
        { error: updateErr?.message || 'Could not update blog.' },
        { status: 500 }
      );
    }

    const post = mapDbBlogToPost({
      ...(updated as Record<string, unknown>),
      author_name: user.fullName,
      blog_categories: { name: category }
    } as Parameters<typeof mapDbBlogToPost>[0]);

    return NextResponse.json({ post });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update blog.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden request origin.' }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const supabase = await createClient();
    const user = await getAuthenticatedUser(supabase);

    if (!user) {
      return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
    }
    if (!user.isAdmin || !user.canManageBlogs) {
      return NextResponse.json(
        { error: 'Only the authorized administrator can delete blogs.' },
        { status: 403 }
      );
    }

    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id });
  } catch {
    return NextResponse.json({ error: 'Failed to delete blog.' }, { status: 500 });
  }
}
