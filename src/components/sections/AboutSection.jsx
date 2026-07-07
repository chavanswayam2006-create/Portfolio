"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Globe, Terminal, Code2, Database } from "lucide-react";

export function AboutSection() {
  return (
    <Section id="about" className="bg-[#0a0a0a]/50 border-y border-white/5">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
        {/* Left Column - Visuals */}
        <div className="w-full md:w-5/12 flex flex-col gap-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/10 blur-[100px] rounded-full -z-10" />
          <Card className="p-1 overflow-hidden pointer-events-auto hover:translate-y-0 relative z-10 border-white/10">
            <div className="aspect-[4/5] rounded-xl bg-[#09090b] flex flex-col items-center justify-start border border-white/5 relative overflow-hidden shadow-2xl">
                <div className="w-full h-10 bg-[#121214] border-b border-white/10 flex items-center px-4 gap-2 shrink-0 shadow-sm">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                    </div>
                </div>
                <div className="w-full h-full pt-8 px-6 flex flex-col gap-3 font-mono text-[13px] sm:text-sm text-muted/90 leading-relaxed overflow-hidden">
                    <p><span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">developer</span> <span className="text-[#ff7b72]">=</span> {"{"}</p>
                    <p className="pl-4">name: <span className="text-[#a5d6ff]">"Swayam Chavan"</span>,</p>
                    <p className="pl-4">role: <span className="text-[#a5d6ff]">"Full Stack & Data Pro"</span>,</p>
                    <p className="pl-4">location: <span className="text-[#a5d6ff]">"Maharashtra, India"</span>,</p>
                    <p className="pl-4">passion: <span className="text-[#a5d6ff]">"Building scalable apps"</span></p>
                    <p>{"};"}</p>
                    <p className="mt-4"><span className="text-[#79c0ff]">developer</span>.<span className="text-[#d2a8ff]">executeMission</span>();</p>
                    <div className="mt-4 text-green-400 opacity-80 flex items-center gap-2 animate-pulse">
                      <span>&gt;</span> Mission success: High performance achieved
                    </div>
                </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Text */}
        <div className="w-full md:w-7/12 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Building digital foundations for modern businesses.</h2>
          <p className="text-muted text-lg mb-6 leading-relaxed">
            I am a passionate Full Stack Web Developer and Data Analyst who helps businesses establish a strong digital presence through modern, responsive, and high-performing websites.
          </p>
          <p className="text-muted text-lg mb-10 leading-relaxed">
            I specialize in building websites that are visually appealing, fast, mobile-friendly, SEO optimized, and focused on generating business growth. Alongside web development, I analyze business data to uncover insights, create dashboards, and support smarter business decisions.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Clean Code", desc: "Maintainable & Scalable", icon: <Terminal className="text-accent mb-3" size={24} /> },
              { title: "SEO Optimized", desc: "Built for search engines", icon: <Globe className="text-accent mb-3" size={24} /> },
              { title: "Data Driven", desc: "Backed by analytics", icon: <Database className="text-accent mb-3" size={24} /> },
              { title: "Modern Stack", desc: "React, Next.js, Node", icon: <Code2 className="text-accent mb-3" size={24} /> }
            ].map((item, i) => (
              <div key={i} className="flex flex-col p-5 border border-white/5 bg-white/[0.02] rounded-xl hover:bg-white/5 hover:border-white/10 transition-all duration-300">
                {item.icon}
                <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                <p className="text-muted text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
