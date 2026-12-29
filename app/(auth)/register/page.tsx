"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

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

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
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

  const onSubmit = (values: RegisterFormValues) => {
    // Replace with your account-creation request.
    console.log("Register form submitted:", values);
  };

  const errorClass = "mt-1.5 text-xs text-rose-600";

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

      <div className="mb-6 space-y-1.5">
        <p className="text-sm font-medium text-slate-500">
          Create your account
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Get started with Ajir
        </h1>
        <p className="text-sm leading-6 text-slate-500">
          Add your details to set up your workspace account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputClass} ${errors.name ? "border-rose-400" : ""}`}
            {...register("name", {
              required: "Please enter your name.",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters.",
              },
            })}
          />
          {errors.name && (
            <p id="name-error" role="alert" className={errorClass}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={`${inputClass} ${errors.phone ? "border-rose-400" : ""}`}
              {...register("phone", {
                required: "Please enter your phone number.",
                pattern: {
                  value: /^\+?[0-9\s()-]{7,20}$/,
                  message: "Enter a valid phone number.",
                },
              })}
            />
            {errors.phone && (
              <p id="phone-error" role="alert" className={errorClass}>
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
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "location-error" : undefined}
              className={`${inputClass} ${errors.location ? "border-rose-400" : ""}`}
              {...register("location", {
                required: "Please enter your location.",
              })}
            />
            {errors.location && (
              <p id="location-error" role="alert" className={errorClass}>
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
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputClass} ${errors.email ? "border-rose-400" : ""}`}
            {...register("email", {
              required: "Please enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p id="email-error" role="alert" className={errorClass}>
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
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`${inputClass} pr-16 ${errors.password ? "border-rose-400" : ""}`}
              {...register("password", {
                required: "Please create a password.",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters.",
                },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-900"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" role="alert" className={errorClass}>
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
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirm-password-error" : undefined
              }
              className={`${inputClass} pr-16 ${errors.confirmPassword ? "border-rose-400" : ""}`}
              {...register("confirmPassword", {
                required: "Please confirm your password.",
                validate: (value) =>
                  value === password || "Passwords do not match.",
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((visible) => !visible)}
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
            <p id="confirm-password-error" role="alert" className={errorClass}>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="h-12 w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/10"
        >
          Create account
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-4 transition hover:decoration-slate-800"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
