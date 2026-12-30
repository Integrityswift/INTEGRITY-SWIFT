"use client";

import { ImageUploadField } from "@/components/admin/ImageUploadField";

import { useActionState } from "react";
import { saveProjectAction } from "@/app/admin/actions";
import {
  Field,
  FormError,
  contentStatusLabel,
  inputClassName,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import {
  CONTENT_STATUSES,
  toCommaList,
  toParagraphText,
  type ActionState,
} from "@/lib/validation/admin";
import type { ProjectRow } from "@/types/database";

const SERVICE_OPTIONS: { value: string; label: string }[] = [
  { value: "website-design", label: "Website Design" },
  { value: "website-development", label: "Website Development" },
  { value: "translation", label: "Translation Services" },
];

export function ProjectForm({ initial }: { initial: ProjectRow | null }) {
  const [state, formAction, pending] = useActionState<
    ActionState,
    FormData
  >(saveProjectAction, null);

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
            placeholder="e.g. Acme Ltd — website redesign"
            className={inputClassName}
          />
        </Field>
        <Field
          label="Slug"
          htmlFor="slug"
          hint="Lowercase letters, numbers and hyphens. Becomes /work/<slug>."
        >
          <input
            id="slug"
            name="slug"
            type="text"
            required
            defaultValue={initial?.slug ?? ""}
            placeholder="acme-redesign"
            className={inputClassName}
          />
        </Field>
      </div>

      <Field
        label="Short description"
        htmlFor="shortDescription"
        hint="One or two sentences shown on portfolio cards (10–600 characters)."
      >
        <textarea
          id="shortDescription"
          name="shortDescription"
          required
          rows={3}
          defaultValue={initial?.short_description ?? ""}
          className={inputClassName}
        />
      </Field>

      <fieldset>
        <legend className="text-xs font-bold tracking-[0.14em] text-brand-navy/70 uppercase">
          Services
        </legend>
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
          {SERVICE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium text-brand-navy"
            >
              <input
                type="checkbox"
                name="services"
                value={option.value}
                defaultChecked={initial?.services.includes(option.value)}
                className="h-5 w-5 accent-[#5916BB]"
              />
              {option.label}
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-brand-navy/55">
          Determines which filtered portfolio views list this project.
        </p>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Platforms"
          htmlFor="platforms"
          hint="Comma-separated, e.g. Wix Studio, Shopify."
        >
          <input
            id="platforms"
            name="platforms"
            type="text"
            defaultValue={toCommaList(initial?.platforms ?? [])}
            className={inputClassName}
          />
        </Field>
        <Field
          label="Industries"
          htmlFor="industries"
          hint="Comma-separated, e.g. Hospitality, Retail."
        >
          <input
            id="industries"
            name="industries"
            type="text"
            defaultValue={toCommaList(initial?.industries ?? [])}
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Solutions (development tags)"
          htmlFor="solutions"
          hint="Comma-separated. Used by development filters."
        >
          <input
            id="solutions"
            name="solutions"
            type="text"
            defaultValue={toCommaList(initial?.solutions ?? [])}
            className={inputClassName}
          />
        </Field>
        <Field label="Project type" htmlFor="projectType">
          <input
            id="projectType"
            name="projectType"
            type="text"
            defaultValue={initial?.project_type ?? ""}
            placeholder="e.g. Business website"
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Status"
          htmlFor="status"
          hint="Only Published entries appear on the public website. Pending review keeps an entry hidden until checks are done."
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
        <Field label="Sort order" htmlFor="sortOrder" hint="Lower numbers appear first.">
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            min={0}
            max={9999}
            defaultValue={initial?.sort_order ?? 0}
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Picture"
          htmlFor="imageUrl"
          hint="Upload a picture, or paste a site-relative path / full URL. Leave blank for no picture."
        >
          <ImageUploadField
            name="imageUrl"
            folder="projects"
            initialUrl={initial?.image_url ?? ""}
          />
        </Field>
        <Field label="Image alt text" htmlFor="imageAlt">
          <input
            id="imageAlt"
            name="imageAlt"
            type="text"
            defaultValue={initial?.image_alt ?? ""}
            placeholder="Describe the screenshot for screen readers."
            className={inputClassName}
          />
        </Field>
      </div>

      <Field
        label="Case study — description"
        htmlFor="descriptionText"
        hint="Overview paragraphs, separated by a blank line. Shown on the case-study page."
      >
        <textarea
          id="descriptionText"
          name="descriptionText"
          rows={8}
          defaultValue={toParagraphText(initial?.description ?? [])}
          className={inputClassName}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Challenge" htmlFor="challenge">
          <textarea
            id="challenge"
            name="challenge"
            rows={4}
            defaultValue={initial?.challenge ?? ""}
            className={inputClassName}
          />
        </Field>
        <Field label="Approach" htmlFor="approach">
          <textarea
            id="approach"
            name="approach"
            rows={4}
            defaultValue={initial?.approach ?? ""}
            className={inputClassName}
          />
        </Field>
      </div>

      <Field
        label="Outcome"
        htmlFor="outcome"
        hint="Only verified, evidenced outcomes — never estimates or invented results."
      >
        <textarea
          id="outcome"
          name="outcome"
          rows={3}
          defaultValue={initial?.outcome ?? ""}
          className={inputClassName}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Year" htmlFor="year" hint="e.g. 2026. Leave blank if unknown.">
          <input
            id="year"
            name="year"
            type="text"
            defaultValue={initial?.year ?? ""}
            placeholder="2026"
            className={inputClassName}
          />
        </Field>
        <Field label="Live URL" htmlFor="liveUrl">
          <input
            id="liveUrl"
            name="liveUrl"
            type="text"
            defaultValue={initial?.live_url ?? ""}
            placeholder="https://…"
            className={inputClassName}
          />
        </Field>
      </div>

      <div className="flex flex-wrap gap-4 border-t-2 border-brand-navy/10 pt-8">
        <Button type="submit">
          {pending ? "Saving…" : initial ? "Save changes" : "Create project"}
        </Button>
        <Button href="/admin/projects" variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  );
}
