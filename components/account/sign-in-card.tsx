"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2Icon, MailIcon } from "lucide-react";

/**
 * Passwordless sign-in. Supabase emails a one-time link; the account_type
 * metadata routes the new user to customer_profiles rather than the staff
 * profiles table (see migration 0004).
 */
export function SignInCard() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent">(
    "idle"
  );
  const [error, setError] = React.useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Accounts are not available right now. Please try again later.");
      return;
    }

    setStatus("sending");
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
        data: { account_type: "customer" },
      },
    });

    if (otpError) {
      setStatus("idle");
      setError("We could not send the link. Check the address and try again.");
      return;
    }
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="rounded-[24px] border border-concrete-200 bg-white p-8 text-center shadow-card">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-camel-green-50 text-camel-green-700">
          <CheckCircle2Icon className="size-7" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-h3 text-concrete-950">Check your email</h2>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-concrete-800">
          We sent a sign-in link to{" "}
          <span className="font-bold text-concrete-950">{email}</span>. Open it
          on this device to reach your account. The link works once and expires
          after a short time.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-bold text-camel-green-700 underline underline-offset-4 hover:text-camel-green-800"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[24px] border border-concrete-200 bg-white p-8 shadow-card"
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-camel-green-50 text-camel-green-700">
        <MailIcon className="size-6" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-h3 text-concrete-950">Sign in to your account</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-concrete-800">
        Enter your email and we will send you a sign-in link. There is no
        password to remember.
      </p>

      <div className="mt-6 space-y-1.5">
        <Label htmlFor="account-email">Email address</Label>
        <Input
          id="account-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.co.tz"
          className="h-12 rounded-full border-concrete-200 px-5"
        />
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={status === "sending" || email.trim().length < 5}
        className="mt-5 h-12 w-full rounded-full bg-camel-green-700 font-bold text-white hover:bg-camel-green-800"
      >
        {status === "sending" ? "Sending link..." : "Email me a sign-in link"}
      </Button>

      <p className="mt-4 text-xs leading-relaxed text-concrete-600">
        Signing in saves your delivery details and order history so you do not
        have to type them again.
      </p>
    </form>
  );
}
