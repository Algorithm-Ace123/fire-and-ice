import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", children, ...props }) {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    urgent: "bg-red-100 text-red-800",
    resolved: "bg-green-100 text-green-800",
    progress: "bg-blue-100 text-blue-800",
    flagged: "bg-yellow-100 text-yellow-800",
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
