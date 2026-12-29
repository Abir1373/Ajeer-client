"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { authClient } from "@/app/lib/auth-client";

type RegisterFormValues = {
  name: string;
  phone: string;
  location: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";
const errorClass = "mt-1.5 text-xs text-rose-600";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const password = watch("password");

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError("");

    try {
      const { error } = await authClient.signUp.email({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        phone: values.phone.trim(),
        location: values.location.trim(),
        callbackURL: "/Overview",
      });

      if (error) {
        setServerError(error.message || "Unable to create your account.");
        return;
      }

      router.replace("/Overview");
      router.refresh();
    } catch {
      setServerError("Could not reach the registration service. Try again.");
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
          A
        </span>
        <div>
          <p className="text-sm font-bold tracking-[0.12em] text-slate-900">
            AJIR
          </p>
          <p className="text-xs text-slate-500">Record management</p>
        </div>
      </div>

      <div className="mb-5 space-y-1.5">
        <p className="text-sm font-medium text-slate-500">
          Create your account
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Get started with Ajir
        </h1>
        <p className="text-sm leading-6 text-slate-500">
          Add your details to create your account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-3.5"
      >
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full name
          </label>
          <input
            id="name"
            autoComplete="name"
            placeholder="Your full name"
            className={`${inputClass} ${errors.name ? "border-rose-400" : ""}`}
            {...register("name", {
              required: "Enter your name.",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters.",
              },
            })}
          />
          {errors.name && (
            <p role="alert" className={errorClass}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+966 5X XXX XXXX"
              className={`${inputClass} ${errors.phone ? "border-rose-400" : ""}`}
              {...register("phone", {
                required: "Enter your phone number.",
                pattern: {
                  value: /^\+?[0-9\s()-]{7,20}$/,
                  message: "Enter a valid phone number.",
                },
              })}
            />
            {errors.phone && (
              <p role="alert" className={errorClass}>
                {errors.phone.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="location"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Location
            </label>
            <input
              id="location"
              autoComplete="address-level2"
              placeholder="City or region"
              className={`${inputClass} ${errors.location ? "border-rose-400" : ""}`}
              {...register("location", { required: "Enter your location." })}
            />
            {errors.location && (
              <p role="alert" className={errorClass}>
                {errors.location.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`${inputClass} ${errors.email ? "border-rose-400" : ""}`}
            {...register("email", {
              required: "Enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p role="alert" className={errorClass}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className={`${inputClass} pr-16 ${errors.password ? "border-rose-400" : ""}`}
              {...register("password", {
                required: "Create a password.",
                minLength: { value: 8, message: "Use at least 8 characters." },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-900"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <p role="alert" className={errorClass}>
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Confirm password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className={`${inputClass} pr-16 ${errors.confirmPassword ? "border-rose-400" : ""}`}
              {...register("confirmPassword", {
                required: "Confirm your password.",
                validate: (value) =>
                  value === password || "Passwords do not match.",
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-900"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.confirmPassword && (
            <p role="alert" className={errorClass}>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {serverError && (
          <p
            role="alert"
            className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-800"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
