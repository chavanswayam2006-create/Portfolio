"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Brambles Cafe",
    desc: "A cozy boutique café platform serving handcrafted coffee, beverages, food and desserts.",
    tech: ["Lovable", "React", "Tailwind CSS"],
    url: "https://brambles-site-spark.lovable.app"
  },
  {
    title: "Lohara Salon",
    desc: "Premium hair, beauty & grooming services platform for a modern aesthetic salon & spa.",
    tech: ["Lovable", "React", "Tailwind CSS"],
    url: "https://build-artistry-suite.lovable.app"
  },
  {
    title: "Advocate V. A. Pardeshi",
    desc: "Trusted legal representation platform providing professional legal guidance and expert solutions.",
    tech: ["Lovable", "React", "Tailwind CSS"],
    url: "https://justice-architects.lovable.app"
  }
];

export function ProjectsSection() {
  return (
    <Section id="projects" className="bg-[#050505]">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Featured Projects.</h2>
          <p className="text-muted text-lg max-w-xl">
            A selection of my recent work showcasing premium design and robust engineering.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className={`flex flex-col gap-6 ${i === 2 ? 'lg:col-span-2' : ''}`}
          >
            <Card className="p-0 overflow-hidden group border-white/10 hover:border-accent/40 bg-white/[0.02]">
              <div className={`relative w-full ${i === 2 ? 'h-[350px] md:h-[450px]' : 'h-[280px] md:h-[350px]'} bg-[#0a0a0a] overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] z-10 opacity-70" />
                
                {/* Simulated Mockup */}
                <div className="absolute top-8 left-8 right-8 bottom-0 bg-[#111111] rounded-t-xl border border-white/10 border-b-0 overflow-hidden group-hover:top-4 transition-all duration-500 shadow-2xl">
                    <div className="w-full h-8 bg-[#1a1a1a] flex items-center px-4 gap-2 border-b border-white/5">
                       <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                       <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                       <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <div className="w-full h-full p-8 flex flex-col gap-6 opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="w-1/2 h-8 bg-white/5 rounded-lg animate-pulse" />
                        <div className="w-full h-32 bg-white/5 rounded-xl" />
                        <div className="grid grid-cols-3 gap-4">
                           <div className="h-20 bg-white/5 rounded-xl" />
                           <div className="h-20 bg-white/5 rounded-xl col-span-2" />
                        </div>
                    </div>
                </div>
              </div>
              
              <div className="p-8 relative z-20">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-muted mb-8 leading-relaxed text-base md:text-lg">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                     <Badge key={tech} variant="default" className="text-xs py-1.5 px-3 bg-white/[0.03] border-white/10 text-muted-foreground">{tech}</Badge>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="glow" size="sm" className="gap-2" onClick={() => window.open(project.url, '_blank')}>
                    Live Demo <ExternalLink size={14} />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
