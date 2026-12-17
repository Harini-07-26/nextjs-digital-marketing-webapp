'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Upload,
  Link2,
  Tag,
  Plus,
  Loader2,
  AlertCircle,
  Sparkles,
  FileText,
  Image as ImageIcon,
  UserCheck
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { BlogPost } from '@/src/data/blogs';
import Loader from '../common/Loader';
import { useAuth } from '../auth/AuthProvider';

interface CreateBlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublished: (post: BlogPost, isEdit?: boolean) => void;
  editingPost?: BlogPost | null;
}

const SUGGESTED_TAGS = [
  'Digital Marketing',
  'SEO Strategy',
  'AI Marketing',
  'GEO & AEO',
  'Content Marketing',
  'Zero-Click Search'
];

const CATEGORY_OPTIONS = [
  'Digital Marketing',
  'SEO Strategy',
  'AI Marketing',
  'Content Marketing',
  'Social Media',
  'PPC Advertising'
];

export default function CreateBlogModal({
  isOpen,
  onClose,
  onPublished,
  editingPost
}: CreateBlogModalProps) {
  const router = useRouter();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEditing = Boolean(editingPost);
  const initialDescription = editingPost
    ? editingPost.content.paragraphs
        .map((p) => (typeof p === 'string' ? p : p.text))
        .join('\n\n')
    : '';

  const [title, setTitle] = useState(editingPost?.title || '');
  const [description, setDescription] = useState(initialDescription);
  const [category, setCategory] = useState(editingPost?.category || 'Digital Marketing');
  const [imageMode, setImageMode] = useState<'upload' | 'url'>(editingPost ? 'url' : 'upload');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState(editingPost?.image || '');

  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(editingPost?.tags || []);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, WebP, or GIF).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Image must be 5MB or smaller.');
      return;
    }

    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setErrorMsg(null);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const addTag = (rawTag: string) => {
    const cleaned = rawTag.trim().replace(/^#/, '');
    if (!cleaned) return;
    if (tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setTagInput('');
      return;
    }
    setTags((prev) => [...prev, cleaned]);
    setTagInput('');
  };

  const removeTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Digital Marketing');
    setImageFile(null);
    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
    setImageUrl('');
    setTagInput('');
    setTags([]);
    setErrorMsg(null);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const pendingTag = tagInput.trim();
    const finalTags =
      pendingTag && !tags.some((t) => t.toLowerCase() === pendingTag.toLowerCase())
        ? [...tags, pendingTag]
        : tags;

    if (title.trim().length < 3) {
      setErrorMsg('Please enter a blog title (at least 3 characters).');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please enter a blog description (at least 10 characters).');
      return;
    }
    if (imageMode === 'upload' && !imageFile && !isEditing) {
      setErrorMsg('Please upload a cover image or switch to Image URL.');
      return;
    }
    if (imageMode === 'url' && !imageUrl.trim() && !isEditing) {
      setErrorMsg('Please paste an image URL or upload an image file.');
      return;
    }
    if (finalTags.length === 0) {
      setErrorMsg('Please add at least one tag for this blog.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      formData.append('category', category);
      formData.append('tags', JSON.stringify(finalTags));
      if (imageMode === 'upload' && imageFile) {
        formData.append('imageFile', imageFile);
      } else if (imageMode === 'url' && imageUrl.trim()) {
        formData.append('imageUrl', imageUrl.trim());
      }

      const endpoint = isEditing && editingPost ? `/api/blogs/${editingPost.id}` : '/api/blogs';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(endpoint, {
        method,
        body: formData
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || `Failed to ${isEditing ? 'update' : 'publish'} blog.`);
        return;
      }

      onPublished(data.post, isEditing);
      resetForm();
      onClose();
      router.refresh();
    } catch {
      setErrorMsg(`Network error while ${isEditing ? 'updating' : 'publishing'} blog. Please try again.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {submitting && <Loader label={isEditing ? 'UPDATING BLOG...' : 'PUBLISHING BLOG...'} />}
      <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-blog-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-border/80 bg-card/95 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close create blog modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="relative z-10 mb-6">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="announcement-badge text-xs">
                  <span className="glow-dot" />
                  {isEditing ? 'Edit Blog Post' : 'Create a New Blog'}
                </span>
                {user && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <UserCheck className="h-3.5 w-3.5" />
                    Author: {user.fullName}
                  </span>
                )}
              </div>
              <h2
                id="create-blog-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-foreground"
              >
                {isEditing ? (
                  <>
                    Update <span className="gradient-text">Article</span>
                  </>
                ) : (
                  <>
                    Publish an <span className="gradient-text">Article</span>
                  </>
                )}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Share digital marketing insights with the GrowthVoice community. Published posts appear
                immediately under your author name.
              </p>
            </div>

            {errorMsg && (
              <div className="relative z-10 mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handlePublish} className="relative z-10 space-y-5">
              {/* Blog Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground/90">
                    <FileText className="h-3.5 w-3.5 text-primary" />
                    <span>Blog Title</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., How AI Search Is Reshaping B2B Lead Generation"
                    className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground/90">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-border/80 bg-background/80 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-foreground/90">
                  Blog Description
                </label>
                <textarea
                  required
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write your article content here. Separate paragraphs with blank lines..."
                  className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>

              {/* Cover Image */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground/90">
                    <ImageIcon className="h-3.5 w-3.5 text-primary" />
                    <span>Cover Image</span>
                  </label>
                  <div className="inline-flex rounded-lg border border-border/70 bg-secondary/40 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setImageMode('upload')}
                      className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                        imageMode === 'upload'
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Upload className="h-3 w-3" />
                      <span>Upload Image</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageMode('url')}
                      className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                        imageMode === 'url'
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Link2 className="h-3 w-3" />
                      <span>Image URL</span>
                    </button>
                  </div>
                </div>

                {imageMode === 'upload' ? (
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {imagePreview ? (
                      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-secondary/30">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imagePreview}
                          alt="Selected blog cover preview"
                          className="h-44 w-full object-cover"
                        />
                        <div className="flex items-center justify-between bg-background/85 px-4 py-2 text-xs backdrop-blur-md">
                          <span className="truncate text-foreground/90 font-medium">
                            {imageFile?.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="font-semibold text-primary hover:underline cursor-pointer shrink-0 ml-3"
                          >
                            Change Image
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border/90 bg-background/40 px-4 py-7 text-center transition-colors hover:border-primary/60 hover:bg-primary/5 cursor-pointer"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Upload className="h-5 w-5" />
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-foreground">
                          Click to upload blog cover image
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          PNG, JPG, WebP or GIF up to 5MB (16:9 recommended)
                        </p>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://example.com/banner.jpg or /blogs/..."
                      className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setImageUrl('/blogs/ai_powered_digital_marketing_10_strategies_for_2027.jpg')
                      }
                      className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                    >
                      Use default GrowthVoice blog banner
                    </button>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground/90">
                  <Tag className="h-3.5 w-3.5 text-primary" />
                  <span>Tags</span>
                </label>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder="Type a tag and press Enter (e.g., SEO, Growth)"
                    className="flex-1 rounded-xl border border-border/80 bg-background/60 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(tagInput)}
                    className="inline-flex items-center gap-1 rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                {/* Selected Tags */}
                {tags.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold text-primary"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          aria-label={`Remove ${tag}`}
                          className="rounded-full hover:text-foreground cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Quick suggested tags */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground mr-1">Suggestions:</span>
                  {SUGGESTED_TAGS.filter((s) => !tags.includes(s)).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => addTag(suggestion)}
                      className="rounded-full border border-border/70 bg-secondary/40 px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                    >
                      + {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4 border-t border-border/60">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto rounded-xl border border-border/80 bg-secondary/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-gradient w-full sm:w-auto px-6 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{isEditing ? 'Saving...' : 'Publishing...'}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>{isEditing ? 'Save Changes' : 'Publish Blog'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
