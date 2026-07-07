"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Search, Database, Layout, BarChart, Server, Wrench } from "lucide-react";

const services = [
  { icon: <Layout />, title: "Business Websites", desc: "Corporate, Cafe, Gym, Salon, and Portfolio sites designed to convert." },
  { icon: <Monitor />, title: "Landing Pages", desc: "High-converting single pages crafted for specific marketing campaigns." },
  { icon: <Search />, title: "SEO Optimization", desc: "Improve your search engine rankings and get found by your customers." },
  { icon: <Smartphone />, title: "Responsive Web Dev", desc: "Flawless experience across all devices, from mobile to desktop." },
  { icon: <Wrench />, title: "Website Maintenance", desc: "Ongoing support and reliable hosting assistance to keep you online." },
  { icon: <BarChart />, title: "Data Visualization", desc: "Power BI and Excel Dashboards to turn your raw data into clear visual insights." },
  { icon: <Database />, title: "Data Analysis", desc: "Deep dive into business metrics to support smarter, data-driven decisions." },
  { icon: <Server />, title: "Custom Web Apps", desc: "Scalable Full Stack web applications tailored to your business needs." }
];

export function ServicesSection() {
  return (
    <Section id="services" className="bg-[#0a0a0a]/30 border-y border-white/5 relative">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="flex flex-col items-center text-center mb-20">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6"
        >
          What I Do Best
        </motion.div>
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.1 }}
           viewport={{ once: true }}
           className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight"
        >
          Premium Services.
        </motion.h2>
        <motion.p 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           viewport={{ once: true }}
           className="text-muted text-lg md:text-xl max-w-2xl font-medium"
        >
          End-to-end digital solutions designed to elevate your brand and optimize your business operations.
        </motion.p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col group hover:border-accent/30 hover:bg-white/[0.04] transition-all duration-500 cursor-default shadow-lg hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)]">
              <div className="h-14 w-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed flex-1">
                {service.desc}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
