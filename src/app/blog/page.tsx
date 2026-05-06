"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { blogPosts, categories, tags, archiveMonths, type Category } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Calendar, Search, ArrowRight, Tag, Clock, User } from "lucide-react";

const categoryColors: Record<Category, string> = {
  Travaux: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  Municipalité: "bg-blue-100 text-blue-700 hover:bg-blue-200",
  Études: "bg-purple-100 text-purple-700 hover:bg-purple-200",
  Archive: "bg-slate-100 text-slate-600 hover:bg-slate-200",
  "Communications du syndic": "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
  "On en parle": "bg-amber-100 text-amber-700 hover:bg-amber-200",
};

const categoryActiveColors: Record<Category, string> = {
  Travaux: "bg-orange-600 text-white",
  Municipalité: "bg-blue-600 text-white",
  Études: "bg-purple-600 text-white",
  Archive: "bg-slate-600 text-white",
  "Communications du syndic": "bg-emerald-600 text-white",
  "On en parle": "bg-amber-600 text-white",
};

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const filtered = blogPosts.filter((post) => {
    const matchSearch =
      search.trim() === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      !activeCategory || post.categories.includes(activeCategory);
    return matchSearch && matchCat;
  });

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 text-[20rem] font-serif font-black text-white leading-none translate-x-1/4 -translate-y-1/4 select-none">
            BLOG
          </div>
        </div>
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-village-earth/10 blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-village-gold block mb-4">
              Actualités de la résidence
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-white mb-6 leading-tight">
              Le Blog du
              <br />
              Conseil Syndical
            </h1>
            <p className="text-white/60 max-w-xl text-lg leading-relaxed">
              Suivez toutes les informations importantes concernant votre
              copropriété : travaux, événements, communications officielles.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12">
          {/* Main content */}
          <div>
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative mb-8"
            >
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-accent" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un article..."
                className="input-field pl-12"
              />
            </motion.div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              <button
                onClick={() => setActiveCategory(null)}
                className={`badge transition-all cursor-pointer ${
                  !activeCategory
                    ? "bg-primary text-white"
                    : "bg-black/5 text-secondary hover:bg-black/10"
                }`}
              >
                Tous
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    setActiveCategory(activeCategory === cat ? null : cat)
                  }
                  className={`badge transition-all cursor-pointer ${
                    activeCategory === cat
                      ? categoryActiveColors[cat]
                      : categoryColors[cat]
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Results count */}
            <p className="text-sm text-accent mb-8 font-medium">
              {filtered.length} article{filtered.length !== 1 ? "s" : ""} trouvé
              {filtered.length !== 1 ? "s" : ""}
            </p>

            {/* Articles */}
            <div className="space-y-6">
              <AnimatePresence>
                {filtered.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-20 text-secondary"
                  >
                    <Tag size={40} className="mx-auto mb-4 text-accent/50" />
                    <p className="text-lg font-serif">Aucun article trouvé.</p>
                    <p className="text-sm text-accent mt-2">
                      Essayez un autre terme ou catégorie.
                    </p>
                  </motion.div>
                ) : (
                  filtered.map((post, index) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group card overflow-hidden"
                    >
                      <div className="flex flex-col sm:flex-row">
                        {/* Image */}
                        {post.image && (
                          <div className="sm:w-56 aspect-video sm:aspect-auto overflow-hidden flex-shrink-0 bg-slate-100">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="p-7 flex flex-col flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-4">
                            {post.categories.map((cat) => (
                              <span
                                key={cat}
                                className={`badge text-[10px] ${categoryColors[cat]}`}
                              >
                                {cat}
                              </span>
                            ))}
                            <div className="flex items-center gap-1.5 text-accent text-xs ml-auto">
                              <Calendar size={12} />
                              {new Date(post.date).toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </div>
                          </div>

                          <h2 className="text-xl font-serif font-semibold text-primary leading-snug mb-3 group-hover:text-village-earth transition-colors duration-300">
                            <Link href={`/blog/${post.id}`}>{post.title}</Link>
                          </h2>

                          <p className="text-secondary text-sm leading-relaxed mb-5 flex-1 line-clamp-2">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-accent">
                              <User size={12} />
                              {post.author}
                            </div>
                            <Link
                              href={`/blog/${post.id}`}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:text-village-earth group-hover:gap-2.5 transition-all uppercase tracking-wider"
                            >
                              Lire <ArrowRight size={13} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Archives */}
            <div className="bg-white rounded-2xl border border-black/5 p-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-accent mb-5">
                Archives
              </h3>
              <ul className="space-y-2">
                {archiveMonths.map((month) => (
                  <li key={month}>
                    <button className="flex items-center justify-between w-full text-sm text-secondary hover:text-primary transition-colors group py-1.5">
                      <span className="flex items-center gap-2">
                        <Clock size={13} className="text-accent" />
                        {month}
                      </span>
                      <ArrowRight
                        size={13}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-2xl border border-black/5 p-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-accent mb-5">
                Étiquettes
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-[#f4f4f2] hover:bg-village-cream text-secondary hover:text-village-earth text-xs rounded-full cursor-pointer transition-all font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-primary rounded-2xl p-6 text-white">
              <h3 className="font-serif font-semibold text-xl mb-3">
                Une question ?
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Le conseil syndical est à votre écoute. N&apos;hésitez pas à nous
                écrire.
              </p>
              <a
                href="mailto:info@amelot1.fr"
                className="block text-center bg-village-earth text-white py-3 rounded-xl text-sm font-semibold hover:bg-village-earth/90 transition-all"
              >
                info@amelot1.fr
              </a>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </main>
  );
}
