"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const storeInfo = {
  name: "VELORA Flagship Store",
  address: "2847 Luxury Avenue, Suite 100",
  city: "Beverly Hills, CA 90210",
  phone: "+1 (310) 555-0199",
  email: "hello@velora.com",
  hours: [
    { day: "Mon - Fri", time: "10:00 AM - 9:00 PM" },
    { day: "Saturday", time: "10:00 AM - 10:00 PM" },
    { day: "Sunday", time: "11:00 AM - 8:00 PM" },
  ],
};

export default function Location() {
  return (
    <section id="location" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs tracking-[0.3em] text-purple-400 uppercase">
            Visit Us
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Find Our Store
          </h2>
          <p className="mx-auto max-w-2xl text-white/50">
            Step into our sanctuary of premium design. Experience devices
            firsthand in an atmosphere crafted for luxury.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass overflow-hidden rounded-2xl"
          >
            <iframe
              title="VELORA Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.715887!2d-118.377!3d34.0736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzI1LjAiTiAxMTjCsDIyJzM3LjIiVw!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="400"
              style={{ border: 0, filter: "grayscale(0.8) contrast(1.1) brightness(0.7)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="mb-6 text-2xl font-semibold text-white">
                {storeInfo.name}
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-purple-400" />
                  <div>
                    <p className="text-white/80">{storeInfo.address}</p>
                    <p className="text-white/50">{storeInfo.city}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-purple-400" />
                  <div>
                    <p className="text-white/80">{storeInfo.phone}</p>
                    <p className="text-white/50">{storeInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-purple-400" />
                  <div className="space-y-1">
                    {storeInfo.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between gap-8 text-sm"
                      >
                        <span className="text-white/50">{h.day}</span>
                        <span className="text-white/80">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="default" asChild>
                  <a
                    href="https://maps.google.com/?q=2847+Luxury+Avenue+Beverly+Hills+CA"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation size={16} />
                    Get Directions
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={`tel:${storeInfo.phone.replace(/\D/g, "")}`}>
                    <Phone size={16} />
                    Call Store
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
