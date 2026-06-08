"use client";

import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import type { UseFormRegisterReturn } from "react-hook-form";
import type { AuthField } from "@/src/types/auth";

type InputFieldProps = AuthField & {
  error?: string;
  registration?: UseFormRegisterReturn;
};

export function InputField({
  label,
  name,
  type,
  placeholder,
  error,
  registration,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-800">
      {label}
      <span className="relative">
        <input
          name={name}
          type={inputType}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 pr-12 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-200/70"
          {...registration}
        />
        {isPassword ? (
          <button
            type="button"
            aria-label={showPassword ? "Esconder password" : "Mostrar password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-950"
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? (
              <EyeSlashIcon className="size-5" />
            ) : (
              <EyeIcon className="size-5" />
            )}
          </button>
        ) : null}
      </span>
      {error ? (
        <span id={`${name}-error`} className="text-xs font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
