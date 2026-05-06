"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "12", label: "Membres actifs" },
  { value: "13+", label: "Articles publiés" },
  { value: "2021", label: "Fondé en" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 hero-gradient" />
      <div className="absolute inset-0 z-10 noise" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-village-green/20 blur-3xl z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-64 h-64 rounded-full bg-village-earth/20 blur-3xl z-10 pointer-events-none" />

      {/* Content */}
      <div className="container-custom relative z-20 pt-28 pb-20">
        <div className="max-w-5xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
              <MapPin size={12} className="text-village-gold" />
              14-18 Rue Amelot, 75011 Paris
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] mb-6"
          >
            Une copropriété
            <br />
            est un{" "}
            <em className="not-italic" style={{ color: "#d4a853" }}>
              petit village
            </em>
            <span className="text-village-gold">...</span>
          </motion.h1>

          {/* Sub tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed font-light"
          >
            Apprenons à nous connaître et à échanger les informations importantes
            qui nous permettront de mieux vivre ensemble...
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-20"
          >
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 bg-white text-primary px-7 py-4 rounded-full font-semibold hover:bg-village-sand hover:scale-105 transition-all duration-300 shadow-xl shadow-black/20"
            >
              Lire le blog
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2.5 text-white border border-white/30 px-7 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-white/60 transition-all duration-300"
            >
              Nous contacter
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center gap-10 md:gap-16"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-white">
                <div className="text-3xl md:text-4xl font-serif font-bold text-village-gold">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 uppercase tracking-widest font-bold mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase font-bold">
          Défiler
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
