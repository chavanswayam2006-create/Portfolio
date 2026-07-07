"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const Button = React.forwardRef(({ className, variant = "primary", size = "default", children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none ring-offset-background cursor-pointer";
  
  const variants = {
    primary: "bg-text-main text-primary hover:bg-white/90 shadow-sm",
    secondary: "bg-secondary text-text-main hover:bg-secondary/80 border border-white/5",
    outline: "border border-white/20 hover:bg-white/5 text-white",
    ghost: "hover:bg-white/10 text-white hover:text-white",
    glow: "bg-accent text-white glow hover:bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]",
  };

  const sizes = {
    default: "h-11 py-2 px-5",
    sm: "h-9 px-4 rounded-md text-xs",
    lg: "h-14 px-8 rounded-lg text-base",
    icon: "h-11 w-11",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
});
Button.displayName = "Button";

export { Button };
