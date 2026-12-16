import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

function Input({ label, required, error, id, ...props }: InputProps) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={id}>
        {label}
        {required && <span> *</span>}
      </label>

      <input
        id={id}
        {...props}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        } disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60`}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default Input;
