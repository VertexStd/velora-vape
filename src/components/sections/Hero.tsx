"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleField from "@/components/effects/ParticleField";
import VapeSmokeShowcase from "@/components/visuals/VapeSmokeShowcase";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const beams = document.querySelectorAll(".light-beam");
      beams.forEach((beam, i) => {
        const el = beam as HTMLElement;
        const speed = (i + 1) * 0.02;
        el.style.transform = `translateX(${(e.clientX - window.innerWidth / 2) * speed}px)`;
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#050505] to-[#0a0a0a]" />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/8 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-blue-600/8 blur-[100px]" />
      </div>

      <ParticleField />

      <div className="light-beam absolute top-0 left-[20%] h-full opacity-30" />
      <div
        className="light-beam absolute top-0 left-[60%] h-full opacity-20"
        style={{ animationDelay: "2s" }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_70%)]" />

      <motion.div
        style={{ opacity, y, scale }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16"
      >
        {/* Text column — clear separation from navbar */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-widest text-white/50 uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500 animate-pulse" />
            <span>Premium Vape Experience</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mb-6 text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">ELEVATE YOUR</span>
            <br />
            <span className="text-gradient-purple">EXPERIENCE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-xl text-base text-white/50 md:text-lg"
          >
            Premium Devices. Modern Design. Exceptional Quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Button variant="default" size="lg" asChild>
              <a href="#products">Explore Collection</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#location">Visit Store</a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </motion.div>
        </div>

        {/* Single flagship vape with virtual smoke */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-md lg:max-w-none"
        >
          <VapeSmokeShowcase
            imageSrc="/images/products/aurora-x-pro.png"
            imageAlt="Aurora X Pro flagship vape device"
            preset="aurora-x-pro"
            priority
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest text-white/30 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-5 rounded-full border border-white/20 p-1"
          >
            <div className="mx-auto h-2 w-1 rounded-full bg-white/40" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
