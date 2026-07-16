"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";

const spanClasses = {
  tall: "md:row-span-2",
  wide: "md:col-span-2",
  normal: "",
};

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs tracking-[0.3em] text-purple-400 uppercase">
            Visual Experience
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            The VELORA Gallery
          </h2>
          <p className="mx-auto max-w-2xl text-white/50">
            Professional product photography and luxury retail visuals — every
            image crafted for the VELORA brand.
          </p>
        </motion.div>

        <div className="grid auto-rows-[250px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0a0a] transition-all duration-500 hover:border-purple-500/20 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]",
                spanClasses[image.span]
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition-all duration-500 group-hover:bg-black/5" />
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent" />
              </div>
              <div className="absolute right-0 bottom-0 left-0 translate-y-full p-6 transition-transform duration-500 group-hover:translate-y-0">
                <p className="text-sm text-white/90">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
