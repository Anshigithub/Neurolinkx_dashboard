import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "px-4 py-2 rounded-xl text-white transition-all",
        {
          "bg-blue-600 hover:bg-blue-700": variant === "primary",
          "bg-slate-600 hover:bg-slate-700":
            variant === "secondary",
          "bg-red-600 hover:bg-red-700": variant === "danger",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}