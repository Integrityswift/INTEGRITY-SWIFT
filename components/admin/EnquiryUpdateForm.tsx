"use client";

import { useActionState } from "react";
import { updateEnquiryAction } from "@/app/admin/actions";
import {
  Field,
  FormError,
  enquiryStatusLabel,
  inputClassName,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import {
  ENQUIRY_STATUSES,
  type ActionState,
} from "@/lib/validation/admin";
import type { EnquiryRow } from "@/types/database";

export function EnquiryUpdateForm({ enquiry }: { enquiry: EnquiryRow }) {
  const [state, formAction, pending] = useActionState<
    ActionState,
    FormData
  >(updateEnquiryAction, null);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={enquiry.id} />
      <FormError error={state?.error} />

      <Field label="Status" htmlFor="status">
        <select
          id="status"
          name="status"
          defaultValue={enquiry.status}
          className={inputClassName}
        >
          {ENQUIRY_STATUSES.map((status) => (
            <option key={status} value={status}>
              {enquiryStatusLabel(status)}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Internal notes"
        htmlFor="internalNotes"
        hint="Private notes for the studio only — never shown to the sender."
      >
        <textarea
          id="internalNotes"
          name="internalNotes"
          rows={4}
          defaultValue={enquiry.internal_notes ?? ""}
          placeholder="e.g. Replied 12 Jan, asked for scope details…"
          className={inputClassName}
        />
      </Field>

      <Button type="submit">
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
