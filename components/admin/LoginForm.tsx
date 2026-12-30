"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import { Field, FormError, inputClassName } from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import type { ActionState } from "@/lib/validation/admin";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<
    ActionState,
    FormData
  >(loginAction, null);

  return (
    <form action={formAction} className="space-y-6">
      <FormError error={state?.error} />
      <Field label="Email address" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="admin@example.com"
          className={inputClassName}
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Your admin password"
          className={inputClassName}
        />
      </Field>
      <Button type="submit" className="w-full sm:w-auto">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
