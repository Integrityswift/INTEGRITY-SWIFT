"use client";

import { ImageUploadField } from "@/components/admin/ImageUploadField";

import { useActionState } from "react";
import { saveArticleAction } from "@/app/admin/actions";
import {
  Field,
  FormError,
  contentStatusLabel,
  inputClassName,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import {
  ARTICLE_CATEGORIES,
  CONTENT_STATUSES,
  toCommaList,
  toParagraphText,
  type ActionState,
} from "@/lib/validation/admin";
import type { ArticleRow } from "@/types/database";

export function ArticleForm({ initial }: { initial: ArticleRow | null }) {
  const [state, formAction, pending] = useActionState<
    ActionState,
    FormData
  >(saveArticleAction, null);

  return (
    <form action={formAction} className="max-w-3xl space-y-8">
      {initial ? <input type="hidden" name="id" value={initial.id} /> : null}
      <FormError error={state?.error} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Title" htmlFor="title">
          <input
            id="title"
            name="title"
            type="text"
            required
            defaultValue={initial?.title ?? ""}
            className={inputClassName}
          />
        </Field>
        <Field
          label="Slug"
          htmlFor="slug"
          hint="Lowercase letters, numbers and hyphens. Becomes /insights/<slug>."
        >
          <input
            id="slug"
            name="slug"
            type="text"
            required
            defaultValue={initial?.slug ?? ""}
            placeholder="choosing-the-right-platform"
            className={inputClassName}
          />
        </Field>
      </div>

      <Field
        label="Description"
        htmlFor="description"
        hint="Meta description and index card text (10–600 characters)."
      >
        <textarea
          id="description"
          name="description"
          required
          rows={3}
          defaultValue={initial?.description ?? ""}
          className={inputClassName}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Category" htmlFor="category">
          <select
            id="category"
            name="category"
            defaultValue={initial?.category ?? "Design"}
            className={inputClassName}
          >
            {ARTICLE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Tags"
          htmlFor="tags"
          hint="Comma-separated topics."
        >
          <input
            id="tags"
            name="tags"
            type="text"
            defaultValue={toCommaList(initial?.tags ?? [])}
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Status"
          htmlFor="status"
          hint="Only Published articles appear on the public website."
        >
          <select
            id="status"
            name="status"
            defaultValue={initial?.status ?? "draft"}
            className={inputClassName}
          >
            {CONTENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {contentStatusLabel(status)}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Publish date"
          htmlFor="publishedAt"
          hint="Leave blank until the article is ready to go live."
        >
          <input
            id="publishedAt"
            name="publishedAt"
            type="date"
            defaultValue={initial?.published_at ?? ""}
            className={inputClassName}
          />
        </Field>
      </div>

      <Field
        label="Intro / standfirst"
        htmlFor="excerpt"
        hint="Optional summary shown under the title. Falls back to the description."
      >
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={initial?.excerpt ?? ""}
          className={inputClassName}
        />
      </Field>

      <Field
        label="Article body"
        htmlFor="contentText"
        hint="One paragraph per block, separated by a blank line."
      >
        <textarea
          id="contentText"
          name="contentText"
          required
          rows={14}
          defaultValue={toParagraphText(initial?.content ?? [])}
          className={inputClassName}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Hero picture"
          htmlFor="imageUrl"
          hint="Upload a picture, or paste a site-relative path / full URL. Leave blank for none."
        >
          <ImageUploadField
            name="imageUrl"
            folder="articles"
            initialUrl={initial?.image_url ?? ""}
          />
        </Field>
        <Field label="Hero image alt text" htmlFor="imageAlt">
          <input
            id="imageAlt"
            name="imageAlt"
            type="text"
            defaultValue={initial?.image_alt ?? ""}
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="flex flex-wrap gap-4 border-t-2 border-brand-navy/10 pt-8">
        <Button type="submit">
          {pending ? "Saving…" : initial ? "Save changes" : "Create article"}
        </Button>
        <Button href="/admin/articles" variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  );
}
