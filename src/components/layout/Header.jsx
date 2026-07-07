"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Analytics", href: "#analytics" },
  { name: "FAQ", href: "#faq" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "py-4 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 shadow-sm" : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl h-full flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Swayam<span className="text-accent">.</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-muted hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2.5 text-sm font-medium bg-white text-primary rounded-md hover:bg-white/90 transition-all shadow-sm hover:scale-105 active:scale-95">
            Let's Talk
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 flex flex-col md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setMobileOpen(false)} className="text-xl font-medium text-muted hover:text-white transition-colors">
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileOpen(false)} className="px-6 py-4 mt-4 text-center text-base font-semibold bg-white text-primary rounded-lg transition-transform active:scale-95">
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
