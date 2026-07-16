"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { products } from "@/data/products";

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative"
    >
      <div className="glass relative overflow-hidden rounded-2xl transition-all duration-500 group-hover:border-purple-500/30 group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#0a0a0a]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={index < 3}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          {product.featured && (
            <div className="absolute top-4 left-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-xs font-medium text-white">
              Featured
            </div>
          )}

          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at 50% 30%, ${product.accent}20 0%, transparent 60%)`,
            }}
          />
        </div>

        <div className="p-6" style={{ transform: "translateZ(20px)" }}>
          <span className="mb-2 inline-block text-xs tracking-widest text-purple-400 uppercase">
            {product.category}
          </span>
          <h3 className="mb-2 text-xl font-semibold text-white">
            {product.name}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm text-white/50">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-white">
              ${product.price}
            </span>
            <button className="rounded-full border border-white/20 px-4 py-2 text-xs text-white/70 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-white">
              View Details
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  return (
    <section id="products" className="section-padding relative">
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
            Our Collection
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Premium Devices
          </h2>
          <p className="mx-auto max-w-2xl text-white/50">
            Meticulously engineered devices that blend cutting-edge technology
            with timeless design aesthetics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
