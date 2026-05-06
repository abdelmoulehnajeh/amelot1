"use client";

import { motion } from "framer-motion";
import { blogPosts, type Category } from "@/lib/data";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";

const categoryColors: Record<Category, string> = {
  Travaux: "bg-orange-100 text-orange-700",
  Municipalité: "bg-blue-100 text-blue-700",
  Études: "bg-purple-100 text-purple-700",
  Archive: "bg-slate-100 text-slate-600",
  "Communications du syndic": "bg-emerald-100 text-emerald-700",
  "On en parle": "bg-amber-100 text-amber-700",
};

export default function BlogSection() {
  const featured = blogPosts.slice(0, 3);
  const rest = blogPosts.slice(3, 6);

  return (
    <section id="blog" className="py-28 bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-label block mb-4"
            >
              Actualités
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl text-primary leading-tight"
            >
              Vie de la résidence
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-bold text-village-earth hover:gap-3 transition-all"
            >
              Voir tous les articles
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Featured 3-column grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {featured.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group card overflow-hidden flex flex-col"
            >
              {/* Image */}
              {post.image && (
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-3 mb-5 flex-wrap">
                  <span
                    className={`badge ${categoryColors[post.categories[0]]} text-[10px]`}
                  >
                    {post.categories[0]}
                  </span>
                  <div className="flex items-center gap-1.5 text-accent text-xs">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>

                <h3 className="text-xl font-serif font-semibold text-primary leading-snug mb-3 group-hover:text-village-earth transition-colors duration-300 flex-1">
                  {post.title}
                </h3>

                <p className="text-secondary text-sm leading-relaxed mb-6 line-clamp-2">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary group-hover:text-village-earth group-hover:gap-3 transition-all duration-200 uppercase tracking-wider mt-auto"
                >
                  Lire la suite
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Secondary list */}
        <div className="grid md:grid-cols-3 gap-6">
          {rest.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group card p-6 flex items-start gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-village-cream flex-shrink-0 flex items-center justify-center">
                <Tag size={18} className="text-village-earth" />
              </div>
              <div className="flex-1 min-w-0">
                <span className={`badge text-[10px] mb-3 ${categoryColors[post.categories[0]]}`}>
                  {post.categories[0]}
                </span>
                <Link href={`/blog/${post.id}`}>
                  <h4 className="text-sm font-semibold text-primary group-hover:text-village-earth transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h4>
                </Link>
                <p className="text-xs text-accent mt-2">
                  {new Date(post.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
