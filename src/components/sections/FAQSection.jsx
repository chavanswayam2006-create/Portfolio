"use client";
import React, { useState } from "react";
import { Section } from "@/components/ui/Section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "What is your pricing structure?", answer: "Pricing varies based on project scope, complexity, and requirements. I offer custom quotes after our initial consultation to ensure you only pay for what you need." },
  { question: "How long does a website take to build?", answer: "A standard business website typically takes 2-4 weeks. More complex web applications or data dashboards can take 1-2 months depending on the exact specifications." },
  { question: "Do you provide website hosting assistance?", answer: "Yes! I can help you set up hosting on platforms like Hostinger, Vercel, or AWS, ensuring your site is fast, secure, and properly configured." },
  { question: "Do you offer ongoing maintenance?", answer: "Absolutely. I provide continuous support and maintenance packages to keep your website updated, secure, and performing at its best." },
  { question: "Will my website be SEO optimized?", answer: "Yes, every website I build includes on-page SEO best practices—such as semantic HTML, meta tags, structured data, and fast loading speeds—to help you rank higher on Google." },
  { question: "What technologies do you use?", answer: "My primary stack includes React, Next.js, Tailwind CSS for frontend, and Node.js with MongoDB for backend. For data analytics, I use Power BI, Excel, SQL, and Python." },
  { question: "How does data analytics help my business?", answer: "Data analytics uncovers hidden trends in your sales, user behavior, and operations. By turning raw data into visual dashboards, you can make informed decisions to increase revenue and efficiency." },
  { question: "Can you redesign my existing website?", answer: "Yes, I specialize in revamping old websites into modern, high-converting digital experiences that align with your current brand identity." },
  { question: "Will the website look good on mobile?", answer: "100%. All my websites are built with a mobile-first approach, ensuring a flawless responsive experience across smartphones, tablets, and desktops." },
  { question: "How do we get started?", answer: "Simply fill out the contact form below or send me an email. We'll schedule a quick discovery call to discuss your goals and how I can help." }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <Section id="faq" className="bg-[#0a0a0a]/30 border-y border-white/5 pb-24">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Frequently Asked Questions.</h2>
        <p className="text-muted text-lg max-w-2xl">Everything you need to know before we start working together.</p>
      </div>

      <div className="max-w-3xl mx-auto w-full">
        {faqs.map((faq, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="mb-4"
          >
            <button 
              onClick={() => toggle(i)}
             className={`w-full flex items-center justify-between p-5 md:p-6 text-left bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all focus:outline-none ${openIndex === i ? 'border-accent/30 bg-white/5 shadow-lg' : ''}`}
            >
              <h4 className="text-white font-medium text-base md:text-lg pr-4">{faq.question}</h4>
              <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} className="text-muted shrink-0 flex items-center justify-center p-1 rounded-full bg-white/5">
                <ChevronDown size={20} />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 md:p-6 text-muted text-base border border-t-0 border-white/5 rounded-b-xl bg-white/[0.01] -mt-2 pt-6 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
