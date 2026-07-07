"use client";
import React, { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    
    // Construct the WhatsApp message
    const { firstName, lastName, email, message } = formData;
    const name = `${firstName} ${lastName}`.trim();
    
    let text = "";
    if (name) text += `Name: ${name}\n`;
    if (email) text += `Email: ${email}\n\n`;
    if (message) text += `Message:\n${message}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappNumber = "918828077988"; // User's number from the page
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Section id="contact" className="bg-[#050505] relative overflow-hidden pt-24 pb-32">
      {/* Background elements */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] -z-10 pointer-events-none rounded-full" />

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
        <div className="w-full lg:w-5/12">
          <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 border border-accent/20"
          >
            Get In Touch
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight"
          >
            Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">amazing.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg mb-12 leading-relaxed"
          >
            Ready to take your online presence to the next level? Reach out for a free consultation or to discuss your next big project.
          </motion.p>

          <div className="flex flex-col gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium mb-1">Phone / WhatsApp</p>
                <p className="text-white font-semibold text-lg">+91 8828077988</p>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium mb-1">Email</p>
                <p className="text-white font-semibold text-lg">swayamc347@gmail.com</p>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium mb-1">Location</p>
                <p className="text-white font-semibold text-lg">Maharashtra, India</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="w-full lg:w-7/12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card hover={false} className="p-8 md:p-10 border-white/10 shadow-2xl relative bg-[#0a0a0a]/80 backdrop-blur-3xl lg:-mt-4">
              <h3 className="text-2xl font-bold text-white mb-6">Send me a message</h3>
              <form className="flex flex-col gap-5" onSubmit={handleWhatsAppSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-muted">First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-muted/50 font-medium" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-muted">Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-muted/50 font-medium" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-muted">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-muted/50 font-medium" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-muted">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Tell me about your project..." className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none placeholder:text-muted/50 font-medium"></textarea>
                </div>
                
                <Button type="submit" variant="glow" size="lg" className="w-full mt-4 gap-2 group text-base h-14">
                  Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
