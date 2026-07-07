"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { PenTool, Code, CheckCircle, Rocket, HeartHandshake, Quote } from "lucide-react";

const process = [
  { icon: <PenTool size={24} />, title: "Design", desc: "Crafting intuitive and aesthetic UI/UX based on your brand." },
  { icon: <Code size={24} />, title: "Development", desc: "Writing clean, scalable, and responsive code." },
  { icon: <CheckCircle size={24} />, title: "Testing", desc: "Ensuring flawless performance and finding bugs." },
  { icon: <Rocket size={24} />, title: "Deployment", desc: "Launching the site with optimal hosting." },
  { icon: <HeartHandshake size={24} />, title: "Support", desc: "Ongoing maintenance and optimization." }
];

const testimonials = [
  { quote: "Swayam completely transformed our online presence. The new website is not only beautiful but extremely fast. Highly recommended!", author: "Sarah Jenkins", role: "CEO, Tech Startup" },
  { quote: "His data analytics dashboards helped us understand our audience better than ever before. A rare mix of web dev and data skills.", author: "Marcus Thorne", role: "Marketing Director" },
  { quote: "Professional, responsive, and incredibly talented. He delivered ahead of schedule and the results were beyond expectations.", author: "Elena Rodriguez", role: "Founder, local Business" }
];

export function ProcessTestimonialSection() {
  return (
    <Section id="process" className="bg-[#050505] pb-32">
      {/* Process Part */}
      <div className="mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">The Process.</h2>
          <p className="text-muted text-lg">A systematic approach to predictable, high-quality results.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />
          {process.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 bg-[#0a0a0a] border border-white/10 rounded-full flex items-center justify-center text-muted mb-6 group-hover:border-accent group-hover:text-accent group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] bg-gradient-to-br from-white/[0.05] to-transparent transition-all duration-500 shadow-xl">
                {step.icon}
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{step.title}</h4>
              <p className="text-muted text-sm px-2 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials Part */}
      <div>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Client Feedback.</h2>
          <p className="text-muted text-lg">Don't just take my word for it.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col justify-between border-white/10 hover:border-accent/30 transition-colors bg-white/[0.02]">
                <div>
                   <Quote className="text-accent/30 mb-6" size={40} />
                   <p className="text-lg text-white/90 mb-10 italic leading-relaxed">"{test.quote}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent to-purple-500 flex items-center justify-center text-lg font-bold text-white shadow-lg">
                    {test.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-white">{test.author}</h5>
                    <p className="text-sm text-muted font-medium">{test.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
