"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
}

const Button = ({
  children,
  href,
  onClick,
  icon,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  fullWidth = false,
}: ButtonProps) => {
  // Base styles
  const baseStyles =
    "font-medium rounded-lg transition-colors duration-200 inline-flex items-center gap-2 justify-center cursor-pointer";

  // Variant styles
  const variantStyles = {
    primary: "bg-[#3DB246] hover:bg-[#16a34a] text-white",
    secondary: "bg-[#4CAF50] hover:bg-[#45a049] text-white",
  };

  // Size styles
  const sizeStyles = {
    sm: "px-6 py-2.5 text-sm",
    md: "px-6 sm:px-8 py-2.5 sm:py-3.5 text-sm sm:text-base",
    lg: "px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg",
  };

  // Width styles
  const widthStyles = fullWidth ? "w-full" : "w-fit";

  // Combine all styles
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} ${className}`;

  // If href is provided, render as Link
  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
        {icon}
      </Link>
    );
  }

  // Otherwise render as button
  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
      {icon}
    </button>
  );
};

export default Button;
