"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp } from "lucide-react";

export function WhyHireMeSection() {
  const reasons = [
    "Modern Premium Design", "Fast Performance", 
    "SEO Optimization", "Mobile Responsive", 
    "Clean & Scalable Code", "Business Growth Focus", 
    "Reliable Support", "Data-Driven Decisions"
  ];

  return (
    <Section id="why-hire-me" className="relative pb-32">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        <div className="w-full lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-8 tracking-tight"
          >
            Why work <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">with me?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg mb-10 leading-relaxed font-medium"
          >
            I don't just build websites; I build digital assets that drive tangible results. By combining cutting-edge development practices, aesthetic UI/UX, and deep data analysis, I deliver solutions that stand out and outperform competitors.
          </motion.p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {reasons.map((reason, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.05) }}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
              >
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-accent" size={14} />
                </div>
                <span className="text-white font-medium text-sm md:text-base">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative hidden lg:flex items-center justify-center h-[500px]">
            {/* Abstract Graphic representing growth and quality */}
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-purple-500/20 rounded-full blur-[100px] pointer-events-none" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[10%] border border-white/10 rounded-full border-dashed"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[25%] border border-accent/20 rounded-full"
                />
                <motion.div
                   initial={{ scale: 0.8, opacity: 0 }}
                   whileInView={{ scale: 1, opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8, type: "spring" }}
                   className="relative z-10 glass-card w-56 h-56 rounded-3xl flex flex-col items-center justify-center rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500 shadow-[0_0_50px_rgba(59,130,246,0.3)] border-accent/30 group"
                >
                   <TrendingUp size={48} className="text-accent mb-4 group-hover:scale-110 transition-transform" />
                   <span className="text-3xl font-extrabold text-white tracking-tighter">Results.</span>
                </motion.div>
            </div>
        </div>
      </div>
    </Section>
  );
}
