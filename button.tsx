import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

export function Button({ asChild, variant="default", size="md", className="", children, ...rest }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium transition-colors";
  const shapes = "rounded-2xl";
  const variants = variant === "outline"
    ? "border border-slate-300 text-slate-700 hover:bg-slate-50"
    : "bg-sky-600 text-white hover:bg-sky-700";
  const sizes = size === "lg" ? "px-5 py-3 text-base" : size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm";

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement, {
      className: `${base} ${shapes} ${variants} ${sizes} ${className} ${(children as any).props?.className || ""}`,
      ...rest
    });
  }
  return (
    <button className={`${base} ${shapes} ${variants} ${sizes} ${className}`} {...rest}>
      {children}
    </button>
  );
}
