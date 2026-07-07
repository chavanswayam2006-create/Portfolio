"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const scrollToProjects = () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  
  return (
    <section id="hero" className="relative min-h-[100svh] w-full flex items-center justify-center pt-24 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Available for new projects
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]"
        >
          Crafting High-Performance <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">
            Digital Experiences
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted max-w-2xl mb-12 font-medium"
        >
          I am <span className="text-white">Swayam Chavan</span>, a passionate Full Stack Web Developer & Data Analyst. I turn complex problems into elegant, fast, and SEO-optimized web solutions that drive business growth.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Button size="lg" className="w-full sm:w-auto text-lg gap-2" variant="glow" onClick={scrollToProjects}>
            View Projects <ArrowRight size={18} />
          </Button>
        </motion.div>
        
        {/* Animated Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-24 mb-10 w-full max-w-4xl"
        >
          {[
            { label: "Projects Completed", value: "30+" },
            { label: "Happy Clients", value: "20+" },
            { label: "Technologies", value: "15+" },
            { label: "Years Experience", value: "3+" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 glass-card rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{stat.value}</h3>
              <p className="text-sm text-muted font-medium text-center">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
