"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Section({ className, children, id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn("py-20 md:py-32 w-full", className)}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {children}
      </div>
    </motion.section>
  );
}
