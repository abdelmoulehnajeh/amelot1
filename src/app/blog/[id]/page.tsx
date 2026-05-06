"use client";

import { blogPosts, type Category } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { use } from "react";
import { Calendar, Tag, ChevronLeft, Download, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const categoryColors: Record<Category, string> = {
  Travaux: "bg-orange-100 text-orange-700",
  Municipalité: "bg-blue-100 text-blue-700",
  Études: "bg-purple-100 text-purple-700",
  Archive: "bg-slate-100 text-slate-600",
  "Communications du syndic": "bg-emerald-100 text-emerald-700",
  "On en parle": "bg-amber-100 text-amber-700",
};

export default function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const post = blogPosts.find((p) => p.id === id);

  // Related posts
  const related = blogPosts
    .filter(
      (p) =>
        p.id !== id &&
        p.categories.some((c) => post?.categories.includes(c))
    )
    .slice(0, 3);

  if (!post) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl font-serif font-bold text-black/10 mb-4">404</p>
            <h1 className="text-2xl font-serif text-primary mb-6">Article non trouvé</h1>
            <Link
              href="/blog"
              className="btn-primary"
            >
              Retour au blog
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const paragraphs = post.content
    .split("\n\n")
    .filter((p) => p.trim().length > 0);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero image */}
      {post.image && (
        <div className="relative h-[55vh] md:h-[65vh] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-primary/40" />
        </div>
      )}

      {/* Article */}
      <article className={`${post.image ? "-mt-24 relative z-10" : "pt-32"} pb-24`}>
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-primary transition-colors mb-10 group"
            >
              <ChevronLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Retour aux articles
            </Link>

            {/* Card wrapper */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/5 p-8 md:p-14">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                {post.categories.map((cat) => (
                  <span
                    key={cat}
                    className={`badge ${categoryColors[cat]}`}
                  >
                    {cat}
                  </span>
                ))}
                <div className="flex items-center gap-1.5 text-accent text-sm ml-auto">
                  <Calendar size={14} />
                  {new Date(post.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-5xl font-serif text-primary leading-tight mb-6">
                {post.title}
              </h1>

              {/* Excerpt */}
              <p className="text-xl text-secondary leading-relaxed mb-10 pb-10 border-b border-black/5 font-light italic">
                {post.excerpt}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 rounded-full bg-village-earth/10 flex items-center justify-center">
                  <User size={18} className="text-village-earth" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{post.author}</p>
                  <p className="text-xs text-accent">Conseil Syndical Amelot 1</p>
                </div>
              </div>

              {/* Content */}
              <div className="prose-custom space-y-6">
                {paragraphs.map((para, i) => {
                  // Detect bullet lists
                  if (para.includes("\n-")) {
                    const lines = para.split("\n");
                    const heading = lines[0].endsWith(":") ? lines[0] : null;
                    const bullets = lines
                      .filter((l) => l.trim().startsWith("-"))
                      .map((l) => l.replace(/^-\s*/, "").trim());
                    return (
                      <div key={i}>
                        {heading && (
                          <h3 className="text-lg font-serif font-semibold text-primary mb-3">
                            {heading.replace(/:$/, "")}
                          </h3>
                        )}
                        <ul className="space-y-2 pl-4">
                          {bullets.map((b, bi) => (
                            <li key={bi} className="flex items-start gap-3 text-secondary text-base leading-relaxed">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-village-earth flex-shrink-0" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }

                  // Numbered lists
                  if (/^\d+\./.test(para.split("\n")[0])) {
                    const lines = para.split("\n").filter((l) => l.trim());
                    return (
                      <ol key={i} className="space-y-2 pl-4 list-none">
                        {lines.map((line, li) => {
                          const cleaned = line.replace(/^\d+\.\s*/, "");
                          return (
                            <li key={li} className="flex items-start gap-3 text-secondary text-base leading-relaxed">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-village-earth/10 text-village-earth text-xs font-bold flex items-center justify-center mt-0.5">
                                {li + 1}
                              </span>
                              {cleaned}
                            </li>
                          );
                        })}
                      </ol>
                    );
                  }

                  // Section heading (short lines ending in nothing, or titled phrases)
                  if (para.split("\n").length === 1 && para.length < 80 && !para.endsWith(".")) {
                    return (
                      <h3 key={i} className="text-xl font-serif font-semibold text-primary pt-4">
                        {para}
                      </h3>
                    );
                  }

                  return (
                    <p key={i} className="text-secondary text-base leading-[1.85] whitespace-pre-wrap">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Downloads */}
              {post.downloads && post.downloads.length > 0 && (
                <div className="mt-12 pt-10 border-t border-black/5">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-accent mb-5">
                    Documents à télécharger
                  </h4>
                  <div className="space-y-3">
                    {post.downloads.map((dl, i) => (
                      <a
                        key={i}
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 rounded-xl bg-[#f4f4f2] hover:bg-village-cream border border-transparent hover:border-village-earth/20 transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-village-earth/10 flex items-center justify-center flex-shrink-0 group-hover:bg-village-earth group-hover:text-white transition-all">
                          <Download size={16} className="text-village-earth group-hover:text-white" />
                        </div>
                        <span className="text-sm font-medium text-primary">
                          {dl.label}
                        </span>
                        <ArrowRight
                          size={14}
                          className="ml-auto text-accent group-hover:text-village-earth group-hover:translate-x-1 transition-all"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mt-10 pt-8 border-t border-black/5 flex items-center gap-3 flex-wrap">
                  <Tag size={14} className="text-accent" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#f4f4f2] text-secondary text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="pb-24 bg-background">
          <div className="container-custom max-w-4xl">
            <h2 className="text-2xl font-serif font-semibold text-primary mb-8">
              Articles similaires
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((rel, i) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group card overflow-hidden"
                >
                  {rel.image && (
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <span className={`badge text-[10px] mb-3 ${categoryColors[rel.categories[0]]}`}>
                      {rel.categories[0]}
                    </span>
                    <h3 className="text-sm font-semibold text-primary leading-snug mb-2 group-hover:text-village-earth transition-colors">
                      <Link href={`/blog/${rel.id}`}>{rel.title}</Link>
                    </h3>
                    <p className="text-xs text-accent">
                      {new Date(rel.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
