"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    year: "2018",
    title: "The Vision",
    description:
      "VELORA was founded with a singular mission: to elevate the vaping experience from commodity to craft.",
  },
  {
    year: "2020",
    title: "Design Philosophy",
    description:
      "We partnered with industrial designers from Milan and Tokyo to create devices that belong in a museum.",
  },
  {
    year: "2022",
    title: "Flagship Store",
    description:
      "Our flagship boutique opened — a 3,000 sq ft sanctuary of dark luxury, ambient lighting, and curated experiences.",
  },
  {
    year: "2024",
    title: "Global Recognition",
    description:
      "Named among the top 10 premium retail experiences worldwide. Over 50,000 satisfied clients globally.",
  },
  {
    year: "2026",
    title: "The Future",
    description:
      "Pioneering sustainable luxury with recyclable materials, carbon-neutral shipping, and next-gen vapor technology.",
  },
];

const standards = [
  {
    title: "Precision Engineering",
    description: "Every device undergoes 127 quality checkpoints before reaching you.",
  },
  {
    title: "Premium Materials",
    description: "Aerospace-grade aluminum, surgical steel, and hand-finished ceramics.",
  },
  {
    title: "Lifetime Support",
    description: "Dedicated concierge service with complimentary maintenance for life.",
  },
];

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          x: -60,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />
      <div className="absolute top-1/2 left-0 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-purple-600/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center"
        >
          <span className="mb-4 inline-block text-xs tracking-[0.3em] text-purple-400 uppercase">
            Our Story
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Redefining Excellence
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-white/50">
            We don&apos;t sell products. We craft experiences. Every detail —
            from the weight of a device in your hand to the ambiance of our
            showroom — is designed to make you feel something extraordinary.
          </p>
        </motion.div>

        <div className="mb-24 grid grid-cols-1 gap-8 md:grid-cols-3">
          {standards.map((standard, index) => (
            <motion.div
              key={standard.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass rounded-2xl p-8 text-center transition-all duration-500 hover:border-purple-500/20 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20">
                <span className="text-gradient-purple text-xl font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mb-3 text-lg font-semibold text-white">
                {standard.title}
              </h3>
              <p className="text-sm text-white/50">{standard.description}</p>
            </motion.div>
          ))}
        </div>

        <div ref={timelineRef} className="relative">
          <div className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-purple-500/50 via-blue-500/30 to-transparent md:left-1/2" />

          {timeline.map((item, index) => (
            <div
              key={item.year}
              className={`timeline-item relative mb-16 flex items-center ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div className="absolute left-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-1/2">
                <div className="h-3 w-3 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
              </div>
              <div className="ml-16 md:ml-0 md:w-1/2 md:px-12">
                <span className="text-gradient-purple mb-2 inline-block text-sm font-bold tracking-widest">
                  {item.year}
                </span>
                <h3 className="mb-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
