"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Building2 } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: "Membres", href: "/#membres" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "glass shadow-sm shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-village-earth rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
            <Building2 size={18} className="text-white" />
          </div>
          <div className="leading-tight">
            <span
              className={`text-lg font-serif font-bold tracking-tight transition-colors duration-300 ${
                scrolled || !isHome ? "text-primary" : "text-white"
              }`}
            >
              Amelot <span className="text-village-earth">1</span>
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                scrolled || !isHome
                  ? "text-secondary hover:text-primary hover:bg-black/5"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="ml-4 bg-village-earth text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-village-earth/90 hover:scale-105 transition-all duration-200 shadow-md shadow-village-earth/30"
          >
            Écrivez-nous
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            scrolled || !isHome
              ? "text-primary hover:bg-black/5"
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white border-t border-black/5"
          >
            <div className="container-custom py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-secondary hover:text-primary hover:bg-black/5 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href="/#contact"
                  className="block text-center bg-village-earth text-white px-6 py-3.5 rounded-full font-semibold hover:bg-village-earth/90 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  Écrivez-nous
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
