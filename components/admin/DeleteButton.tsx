"use client";

/**
 * Delete submit button with a confirmation prompt. The actual deletion
 * runs in a server action (see app/admin/actions.ts).
 */
export function DeleteButton({
  action,
  id,
  label = "Delete",
  confirmMessage = "Delete this permanently? This cannot be undone.",
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  label?: string;
  confirmMessage?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmMessage)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex min-h-11 items-center border-2 border-red-800 bg-white px-4 text-sm font-bold text-red-900 transition-colors hover:bg-red-800 hover:text-white"
      >
        {label}
      </button>
    </form>
  );
}
