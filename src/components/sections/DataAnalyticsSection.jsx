"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { BarChart3, PieChart, LineChart, Table, Database } from "lucide-react";

export function DataAnalyticsSection() {
  return (
    <Section id="analytics" className="relative bg-[#0a0a0a]/30 border-y border-white/5 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2 order-2 lg:order-1 relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
           
           <div className="grid grid-cols-2 gap-4">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="col-span-2 glass-card rounded-2xl p-8 border-white/10 flex flex-col gap-6 overflow-hidden relative group shadow-xl"
             >
               <div className="absolute right-0 top-0 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full" />
               <div className="flex justify-between items-center z-10">
                 <h4 className="font-semibold text-white text-lg">Revenue Growth</h4>
                 <LineChart className="text-purple-400" size={24} />
               </div>
               <div className="w-full h-32 flex items-end justify-between gap-3 mt-4 z-10">
                 {[40, 55, 45, 70, 60, 85, 95].map((h, i) => (
                   <motion.div 
                     key={i}
                     initial={{ height: 0 }}
                     whileInView={{ height: `${h}%` }}
                     transition={{ duration: 1, delay: i * 0.1 }}
                     viewport={{ once: true }}
                     className="w-full bg-gradient-to-t from-purple-500/20 to-purple-500/60 rounded-t-sm group-hover:to-purple-400 transition-colors"
                   />
                 ))}
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="glass-card rounded-2xl p-6 border-white/10 flex flex-col gap-4 shadow-lg justify-center items-center"
             >
               <div className="flex justify-between items-center w-full mb-2">
                 <h4 className="font-semibold text-white">Segment</h4>
                 <PieChart className="text-accent" size={20} />
               </div>
               <div className="relative w-28 h-28 mx-auto">
                 <div className="absolute inset-0 border-[8px] border-white/10 rounded-full" />
                 <div className="absolute inset-0 border-[8px] border-accent rounded-full border-t-transparent border-l-transparent rotate-45 hover:rotate-90 transition-transform duration-700" />
                 <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-xl">75%</div>
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="glass-card rounded-2xl p-6 border-white/10 flex flex-col gap-4 items-center justify-center text-center shadow-lg"
             >
               <BarChart3 className="text-green-400 mb-2" size={40} />
               <div>
                  <h4 className="text-3xl font-bold text-white">+142%</h4>
                  <p className="text-sm text-muted mt-1">Conversion Rate</p>
               </div>
             </motion.div>
           </div>
        </div>
        
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-sm font-semibold mb-6 border border-purple-500/20"
          >
            Data Intelligence
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight"
          >
            Turning Metrics into <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Actions.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg md:text-xl mb-10 leading-relaxed font-medium"
          >
            A great website is only the beginning. Using Power BI, Excel, and Python, I analyze user behavior and business metrics to provide actionable insights. I bridge the gap between raw data and strategic decisions.
          </motion.p>
          
          <ul className="space-y-4">
            {[
              { icon: <BarChart3 size={20} />, text: "Interactive Power BI & Excel Dashboards" },
              { icon: <Database size={20} />, text: "SQL Data Modeling & SQL Queries" },
              { icon: <PieChart size={20} />, text: "Exploratory Data Analysis in Python" },
              { icon: <Table size={20} />, text: "Business Reports & KPI Tracking" }
            ].map((item, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="flex items-center gap-4 text-white font-medium bg-white/[0.02] p-5 rounded-xl border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all"
              >
                <div className="text-purple-400 bg-purple-500/10 p-2 rounded-lg">{item.icon}</div>
                {item.text}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
