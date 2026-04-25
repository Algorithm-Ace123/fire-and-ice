import { cn } from "@/lib/utils";

export function Button({ className, variant = "primary", size = "md", children, ...props }) {
  const variants = {
    primary: "bg-gradient-to-r from-fire-orange to-deep-red text-white hover:shadow-lg hover:scale-105",
    ice: "bg-gradient-to-r from-ice-blue to-pale-blue text-dark-navy hover:shadow-lg hover:scale-105",
    outline: "border-2 border-dark-navy text-dark-navy hover:bg-dark-navy hover:text-white",
    ghost: "text-dark-navy hover:bg-neutral-grey",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        "rounded-full font-bold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
