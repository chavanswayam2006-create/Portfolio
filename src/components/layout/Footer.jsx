"use client";
import React from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#050505] pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tight mb-6 inline-block">
              Swayam<span className="text-accent">.</span>
            </a>
            <p className="text-muted max-w-md mb-8">
              Crafting High-Performance Websites & Turning Business Data into Actionable Insights. Available for freelance opportunities.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/__.swayammm.__" target="_blank" rel="noopener noreferrer" className="h-11 w-11 inline-flex items-center justify-center rounded-md hover:bg-white/10 text-white transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="h-11 w-11 inline-flex items-center justify-center rounded-md hover:bg-white/10 text-white transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="h-11 w-11 inline-flex items-center justify-center rounded-md hover:bg-white/10 text-white transition-colors">
                <FaGithub size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-muted">
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-accent transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-muted">
              <li>Full Stack Web Dev</li>
              <li>Data Analytics</li>
              <li>UI/UX Design</li>
              <li>Business Dashboards</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-muted text-sm mb-4 md:mb-0">
            © {currentYear} Swayam Chavan. All rights reserved.
          </p>
          <Button variant="ghost" className="text-muted hover:text-white" onClick={scrollToTop}>
            Back to top <ArrowUp className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </footer>
  );
}
