import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean;
}

function Button({
  variant = "primary",
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {

  const baseClasses =
    "rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variantClasses = {
    primary:
      "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500",

    secondary:
      "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 focus:ring-emerald-500",

    danger:
      "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
  };

  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
}

export default Button;