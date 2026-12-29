"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { authClient } from "@/app/lib/auth-client";

type ResetPasswordValues = {
  password: string;
  confirmPassword: string;
};

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <rect
        x="5"
        y="10"
        width="14"
        height="10"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8 10V7.5a4 4 0 0 1 8 0V10m-4 4v2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PasswordField({
  id,
  label,
  placeholder,
  error,
  registration,
}: {
  id: string;
  label: string;
  placeholder: string;
  error?: string;
  registration: ReturnType<
    ReturnType<typeof useForm<ResetPasswordValues>>["register"]
  >;
}) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClass} pr-16 ${error ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/10" : ""}`}
          {...registration}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    defaultValues: { password: "", confirmPassword: "" },
  });
  const password = watch("password");

  const onSubmit = async (values: ResetPasswordValues) => {
    setServerError("");
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setServerError(
        "This reset link is incomplete. Request a new password-reset link and try again.",
      );
      return;
    }

    try {
      const { error } = await authClient.resetPassword({
        newPassword: values.password,
        token,
      });
      if (error) {
        setServerError(
          error.message ||
            "This reset link may have expired. Request a new one to continue.",
        );
        return;
      }
      setDone(true);
    } catch {
      setServerError(
        "We couldn’t reset your password. Please request a new link and try again.",
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div
        className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${done ? "bg-emerald-600 text-white shadow-emerald-900/10" : "bg-slate-900 text-white shadow-slate-900/10"}`}
      >
        {done ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6"
          >
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <LockIcon />
        )}
      </div>

      {done ? (
        <section aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            All set
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Password updated
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Your new password is ready. Sign in with it to get back to your
            account.
          </p>
          <Link
            href="/login"
            className="mt-7 flex h-12 w-full items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/15"
          >
            Back to sign in
          </Link>
        </section>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Secure your account
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Create a new password
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Choose a strong password you haven’t used before. It must be at
            least 8 characters.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            <PasswordField
              id="password"
              label="New password"
              placeholder="At least 8 characters"
              error={errors.password?.message}
              registration={register("password", {
                required: "Enter a new password.",
                minLength: { value: 8, message: "Use at least 8 characters." },
              })}
            />
            <PasswordField
              id="confirmPassword"
              label="Confirm new password"
              placeholder="Type your new password again"
              error={errors.confirmPassword?.message}
              registration={register("confirmPassword", {
                required: "Confirm your new password.",
                validate: (value) =>
                  value === password || "Your passwords don’t match.",
              })}
            />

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
              {isSubmitting ? "Updating password…" : "Update password"}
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

      {!done && (
        <Link
          href="/login"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4"
          >
            <path
              d="M15.5 10h-11m4.5 4.5L4.5 10 9 5.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to sign in
        </Link>
      )}
    </div>
  );
}
