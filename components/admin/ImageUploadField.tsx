"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { inputClassName } from "@/components/admin/fields";

const BUCKET = "site-images";

/**
 * Picture field for admin forms: upload a file straight from the admin
 * (stored in the public `site-images` Storage bucket, migration 0003) or
 * paste an existing URL. The value submits through the same `imageUrl`
 * form field the server actions already validate and store, so published
 * pictures render on the public site immediately.
 */
export function ImageUploadField({
  name,
  folder,
  initialUrl,
}: {
  /** Form field name (always `imageUrl` for projects/articles). */
  name: string;
  /** Storage folder prefix inside the bucket. */
  folder: "projects" | "articles";
  initialUrl: string;
}) {
  const [value, setValue] = useState(initialUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFileChosen(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
    const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
    const supabase = createClient();
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { cacheControl: "3600", upsert: false });
    setBusy(false);
    if (uploadError) {
      setError(`Upload failed: ${uploadError.message}`);
      return;
    }
    setValue(
      supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl,
    );
  }

  return (
    <div className="space-y-3">
      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Upload a picture below, or paste an image URL…"
        className={inputClassName}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="border-2 border-brand-navy bg-brand-purple px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-navy disabled:opacity-60"
        >
          {busy ? "Uploading…" : "Upload picture"}
        </button>
        {value ? (
          <button
            type="button"
            onClick={() => setValue("")}
            className="text-sm font-semibold text-brand-navy/70 underline underline-offset-2 hover:text-brand-purple"
          >
            Remove picture
          </button>
        ) : null}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label="Choose a picture file to upload"
          onChange={(event) => {
            void onFileChosen(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
      {error ? (
        <p role="alert" className="text-sm font-medium text-red-800">
          {error}
        </p>
      ) : null}
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element -- admin preview of an arbitrary uploaded/pasted URL
        <img
          src={value}
          alt="Current picture preview"
          className="max-h-48 w-auto border-2 border-brand-navy/20 object-contain"
        />
      ) : null}
    </div>
  );
}
