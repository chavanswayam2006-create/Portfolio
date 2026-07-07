"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const Card = React.forwardRef(({ className, children, hover = true, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      whileHover={hover ? { y: -5 } : {}}
      className={cn("glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
});
Card.displayName = "Card";

export { Card };
