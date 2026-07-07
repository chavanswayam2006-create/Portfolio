import React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, children, variant = "default", ...props }) {
  const variants = {
    default: "bg-white/10 text-white border border-white/20",
    accent: "bg-accent/20 text-accent border border-accent/20",
  };
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md", variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
