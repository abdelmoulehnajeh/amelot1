"use client";

import { siteConfig } from "@/lib/data";
import { Mail, MapPin, ArrowUp, Building2, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const quickLinks = [
  { name: "Accueil", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: "Membres", href: "/#membres" },
];

const categories = [
  "Travaux",
  "Municipalité",
  "Études",
  "On en parle",
  "Communications du syndic",
];

export default function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer id="contact" className="bg-[#0a1520] text-white pt-24 pb-10">
      <div className="container-custom">
        {/* Top grid */}
        <div className="grid lg:grid-cols-3 gap-16 mb-20 pb-20 border-b border-white/10">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-village-earth rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Building2 size={20} className="text-white" />
              </div>
              <span className="text-xl font-serif font-bold">
                Amelot <span className="text-village-gold">1</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-village-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider font-bold mb-1">Adresse</p>
                  <p className="text-sm text-white/70">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-village-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider font-bold mb-1">Email</p>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-1">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
                Navigation
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
                Catégories
              </h4>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={`/blog?cat=${encodeURIComponent(cat)}`}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
              Écrivez-nous
            </h3>
            <h2 className="text-2xl font-serif font-semibold mb-6 leading-snug">
              Restons en contact
            </h2>

            {sent ? (
              <div className="bg-village-green/20 border border-village-green/30 rounded-2xl p-6 text-center">
                <div className="text-3xl mb-3">✓</div>
                <p className="text-white font-semibold">Message envoyé !</p>
                <p className="text-white/50 text-sm mt-1">Nous vous répondrons sous peu.</p>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Votre nom"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 outline-none text-white placeholder:text-white/30 text-sm transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 outline-none text-white placeholder:text-white/30 text-sm transition-all"
                  />
                </div>
                <textarea
                  placeholder="Votre message..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 outline-none text-white placeholder:text-white/30 text-sm transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-village-earth text-white py-3.5 rounded-xl font-semibold hover:bg-village-earth/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-village-earth/30"
                >
                  <Send size={15} />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-xs">
            {siteConfig.copyright} — Tous droits réservés.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5 text-xs font-bold text-white/40 hover:text-white transition-colors"
          >
            Retour en haut
            <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-all group-hover:-translate-y-1">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
