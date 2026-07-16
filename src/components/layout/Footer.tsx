"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmail("");
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#030303]">
      <div className="absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                <span className="font-display text-sm font-bold text-white">V</span>
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                VELORA
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-white/40">
              Elevating the vaping experience through premium design, exceptional
              quality, and unparalleled service.
            </p>
            <a
              href="https://maps.google.com/?q=2847+Luxury+Avenue+Beverly+Hills+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-purple-400 transition-colors hover:text-purple-300"
            >
              <MapPin size={14} />
              View on Google Maps
            </a>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold tracking-widest text-white uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold tracking-widest text-white uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-white/40">
                <MapPin size={14} className="shrink-0 text-purple-400" />
                2847 Luxury Avenue, Beverly Hills, CA
              </li>
              <li>
                <a
                  href="tel:+13105550199"
                  className="flex items-center gap-3 text-sm text-white/40 transition-colors hover:text-white"
                >
                  <Phone size={14} className="shrink-0 text-purple-400" />
                  +1 (310) 555-0199
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@velora.com"
                  className="flex items-center gap-3 text-sm text-white/40 transition-colors hover:text-white"
                >
                  <Mail size={14} className="shrink-0 text-purple-400" />
                  hello@velora.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold tracking-widest text-white uppercase">
              Newsletter
            </h4>
            <p className="mb-4 text-sm text-white/40">
              Be the first to know about new collections and exclusive offers.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                required
              />
              <Button type="submit" variant="default" size="icon">
                <ArrowRight size={16} />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} VELORA. All rights reserved.
          </p>
          <motion.a
            href="https://vertexstudio.ai"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="text-xs text-white/30 transition-colors hover:text-purple-400"
          >
            Crafted by Vertex Studio
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
