"use client";

import { motion } from "framer-motion";
import Vape4DView from "@/components/visuals/Vape4DView";

export default function ProductShowcase3D() {
  return (
    <section id="collections" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />
      <div className="absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-purple-600/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs tracking-[0.3em] text-purple-400 uppercase">
            4D Experience
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Crafted to Perfection
          </h2>
          <p className="mx-auto max-w-2xl text-white/50">
            Rotate and explore our Aurora X Pro in immersive 4D — drag to view
            every angle with live virtual vapor.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto aspect-[16/10] max-w-4xl"
        >
          <Vape4DView className="h-full" />
        </motion.div>
      </div>
    </section>
  );
}
