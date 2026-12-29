"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { authClient } from "@/app/lib/auth-client";

type ForgotPasswordValues = { email: string };

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m5 7 7 5.5L19 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path
        d="M15.5 10h-11m4.5 4.5L4.5 10 9 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({ defaultValues: { email: "" } });

  const onSubmit = async ({ email }: ForgotPasswordValues) => {
    setServerError("");
    try {
      const { error } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        setServerError(
          error.message || "We couldn’t send the reset link. Please try again.",
        );
        return;
      }
      setSent(true);
    } catch {
      setServerError(
        "We couldn’t reach the service. Check your connection and try again.",
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/10">
        <MailIcon />
      </div>

      {sent ? (
        <section aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Check your inbox
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Your reset link is on its way
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            If an account matches that email, we’ve sent a link to reset its
            password. Check your inbox and spam folder.
          </p>
          <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50/80 p-4 text-sm leading-6 text-emerald-900">
            The link may take a minute to arrive. You can safely close this page
            after checking your email.
          </div>
        </section>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Account recovery
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Forgot your password?
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            No worries. Enter the email linked to your account and we’ll send
            you a secure reset link.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`${inputClass} ${errors.email ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/10" : ""}`}
                {...register("email", {
                  required: "Enter your email address.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
              />
              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-2 text-xs text-rose-600"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            {serverError && (
              <p
                role="alert"
                className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-700"
              >
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/15 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending link…" : "Send reset link"}
              {!isSubmitting && (
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              )}
            </button>
          </form>
        </>
      )}

      <Link
        href="/login"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10"
      >
        <ArrowLeftIcon />
        Back to sign in
      </Link>
    </div>
  );
}
