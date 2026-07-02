import React from "react";
import { LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "outline" | "danger";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  icon?: LucideIcon;
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm",
  secondary:
    "bg-indigo-500 text-white hover:bg-indigo-600 shadow-sm",
  outline:
    "bg-white text-slate-500 border border-slate-300 hover:bg-slate-50",
  danger:
    "bg-red-500 text-white hover:bg-red-600 shadow-sm",
};

const Button: React.FC<ButtonProps> = ({
  title,
  icon: Icon,
  variant = "primary",
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${variantStyles[variant]} ${className}`}
    >
      {Icon && <Icon size={16} />}
      {title}
    </button>
  );
};

export default Button;