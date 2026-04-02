import type React from "react";

interface GradientButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "gradient" | "ghost" | "outline";
  className?: string;
}

export default function GradientButton({
  children,
  size = "md",
  variant = "gradient",
  className = "",
  type = "button",
  ...props
}: GradientButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  }[size];

  if (variant === "gradient") {
    return (
      <button
        type="button"
        {...props}
        className={`gradient-btn text-white font-semibold rounded-xl flex items-center justify-center gap-2 ${sizeClasses} ${className}`}
        style={{
          background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
        }}
      >
        {children}
      </button>
    );
  }

  if (variant === "ghost") {
    return (
      <button
        type="button"
        {...props}
        className={`text-muted-foreground hover:text-foreground bg-transparent hover:bg-white/5 font-medium rounded-xl transition-all duration-150 flex items-center justify-center gap-2 ${sizeClasses} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      {...props}
      className={`text-foreground border border-white/15 hover:border-white/30 bg-transparent hover:bg-white/5 font-medium rounded-xl transition-all duration-150 flex items-center justify-center gap-2 ${sizeClasses} ${className}`}
    >
      {children}
    </button>
  );
}
