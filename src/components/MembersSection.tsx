"use client";

import { motion } from "framer-motion";
import { members } from "@/lib/data";
import { Mail, Crown, Shield, Users, Key } from "lucide-react";

const roleConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  Président: {
    icon: <Crown size={14} />,
    color: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
  Titulaire: {
    icon: <Shield size={14} />,
    color: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  Suppléant: {
    icon: <Users size={14} />,
    color: "bg-green-500/20 text-green-300 border-green-500/30",
  },
  Gardienne: {
    icon: <Key size={14} />,
    color: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "from-village-earth to-village-earth-light",
  "from-village-green to-village-green-light",
  "from-slate-600 to-slate-400",
  "from-indigo-600 to-indigo-400",
  "from-rose-600 to-rose-400",
  "from-amber-600 to-amber-400",
];

export default function MembersSection() {
  return (
    <section id="membres" className="py-28 bg-primary relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 text-[18rem] font-serif font-black leading-none text-white select-none">
          VILLAGE
        </div>
      </div>
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-village-green/10 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-village-earth/10 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="block text-xs font-bold tracking-[0.25em] uppercase text-village-gold mb-4"
          >
            Notre équipe
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-white leading-tight mb-6"
          >
            Le Conseil Syndical
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            Les membres bénévoles qui œuvrent au quotidien pour le bien-être et
            la gestion de notre résidence Amelot 1.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {members.map((member, index) => {
            const roleInfo = roleConfig[member.role] || roleConfig["Titulaire"];
            const color = avatarColors[index % avatarColors.length];
            return (
              <motion.div
                key={member.email}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300"
              >
                {/* Avatar */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-white font-bold text-lg font-serif">
                    {getInitials(member.name)}
                  </span>
                </div>

                {/* Role badge */}
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border mb-3 ${roleInfo.color}`}
                >
                  {roleInfo.icon}
                  {member.role}
                </div>

                {/* Name */}
                <h4 className="text-white font-serif font-semibold text-base leading-snug mb-3 group-hover:text-village-gold transition-colors">
                  {member.name}
                </h4>

                {/* Email */}
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white/80 transition-colors truncate max-w-full"
                >
                  <Mail size={12} />
                  <span className="truncate">{member.email}</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
