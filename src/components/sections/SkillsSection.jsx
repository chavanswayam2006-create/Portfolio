"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

const skills = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Database", items: ["MongoDB", "Firebase", "SQL"] },
  { category: "Data Analytics", items: ["Power BI", "Excel", "Python", "Data Visualization", "Business Reports"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Hostinger"] }
];

export function SkillsSection() {
  return (
    <Section id="skills" className="relative">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical Arsenal</h2>
        <p className="text-muted text-lg max-w-2xl">
          A comprehensive toolkit bridging the gap between high-performance web development and actionable data analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {skills.map((skillGroup, i) => (
          <motion.div 
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass-card rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-accent/10 transition-colors duration-500 pointer-events-none" />
            <h3 className="text-xl font-bold text-white mb-6 relative z-10 tracking-tight">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-2.5 relative z-10">
              {skillGroup.items.map((skill) => (
                <Badge key={skill} variant="default" className="hover:border-accent/40 hover:bg-white/10 transition-colors cursor-default py-1.5 px-3">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
