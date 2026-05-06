"use client";

import { motion } from "framer-motion";
import { Home, FileText, Users, Wrench } from "lucide-react";

const features = [
  {
    icon: <Home size={22} />,
    title: "Vie commune",
    desc: "Nous favorisons les échanges et la convivialité entre tous les résidents de la copropriété.",
  },
  {
    icon: <FileText size={22} />,
    title: "Information transparente",
    desc: "Toutes les décisions et rapports techniques sont partagés directement avec les habitants.",
  },
  {
    icon: <Wrench size={22} />,
    title: "Gestion des travaux",
    desc: "Suivi rigoureux des interventions, audits et réfections pour maintenir la résidence en excellent état.",
  },
  {
    icon: <Users size={22} />,
    title: "Conseil bénévole",
    desc: "12 membres élus, copropriétaires engagés, qui consacrent leur temps au bien-être collectif.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-village-cream/60 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl shadow-primary/10">
              <img
                src="https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?q=80&w=2070&auto=format&fit=crop"
                alt="Résidence Amelot 1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 md:-right-10 bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-village-earth/10 flex items-center justify-center">
                  <Home size={18} className="text-village-earth" />
                </div>
                <div>
                  <div className="text-xs text-accent uppercase tracking-wider font-bold">Résidence</div>
                  <div className="text-sm font-semibold text-primary">Amelot 1</div>
                </div>
              </div>
              <p className="text-xs text-secondary leading-relaxed italic">
                « Un lien essentiel entre le conseil et les habitants. »
              </p>
            </motion.div>

            {/* Small badge */}
            <div className="absolute top-6 left-6 bg-village-earth text-white rounded-xl px-4 py-2 text-xs font-bold shadow-lg">
              75011 Paris
            </div>
          </motion.div>

          {/* Text side */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-label block mb-4"
            >
              Notre vision
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl text-primary leading-tight mb-6"
            >
              Pour une copropriété{" "}
              <span className="text-gradient">harmonieuse</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-lg leading-relaxed mb-10"
            >
              Bienvenue sur l&apos;espace numérique de la copropriété Amelot 1.
              Ce blog a été conçu pour être un pont permanent entre votre conseil
              syndical et chaque habitant, qu&apos;il soit propriétaire ou locataire.
              Dans ce « petit village » que constitue notre immeuble, la
              communication est le ciment de notre vie commune.
            </motion.p>

            {/* Features grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-village-cream flex items-center justify-center text-village-earth flex-shrink-0 group-hover:bg-village-earth group-hover:text-white transition-all duration-300">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-secondary text-xs leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
