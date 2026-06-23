'use client';

import { motion } from 'framer-motion';
import {
  Crown,
  Shield,
  FileText,
  Wallet,
  Users,
  GraduationCap,
  Megaphone,
  FlaskConical,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';
import { divisions } from '@/data/divisions';

const iconMap: Record<string, LucideIcon> = {
  crown: Crown,
  shield: Shield,
  fileText: FileText,
  wallet: Wallet,
  users: Users,
  graduationCap: GraduationCap,
  megaphone: Megaphone,
  flaskConical: FlaskConical,
  briefcase: Briefcase,
};

function DivisionCard({
  division,
  index,
}: {
  division: (typeof divisions)[0];
  index: number;
}) {
  const Icon = iconMap[division.icon] || Crown;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(135deg, ${division.color}10, ${division.color}20)` }}
      />

      <div className="relative bg-card rounded-2xl border border-card-border p-6 h-full overflow-hidden">
        {/* Top Gradient Line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: division.color }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
        />

        {/* Icon */}
        <motion.div
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
          style={{
            backgroundColor: `${division.color}15`,
            border: `1px solid ${division.color}30`,
          }}
          whileHover={{
            scale: 1.1,
            boxShadow: `0 0 30px ${division.color}40`,
          }}
        >
          <Icon className="w-7 h-7 transition-all duration-300" style={{ color: division.color }} />
        </motion.div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {division.name}
          </h3>
          <span
            className="inline-block px-3 py-0.5 text-xs font-medium rounded-full mb-3"
            style={{
              backgroundColor: `${division.color}15`,
              color: division.color,
              border: `1px solid ${division.color}30`,
            }}
          >
            {division.acronym}
          </span>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {division.description}
          </p>
        </div>

        {/* Hover Indicator */}
        <motion.div
          className="absolute bottom-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: division.color }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function DivisionsSection() {
  const struktur = [
    // Row 1: Leadership
    divisions[0], // Ketua Umum
    divisions[1], // Wakil Ketua
    // Row 2: Secretariat
    divisions[2], // Sekretaris
    divisions[3], // Bendahara
    // Row 3: Divisions
    divisions[4], // Kaderisasi
    divisions[5], // PSDM
    divisions[6], // humas
    divisions[7], // Riset
    divisions[8], // KWU
  ];

  return (
    <section id="divisions" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
            STRUKTUR ORGANISASI
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Divisi & Kepengurusan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kenali struktur dan divisi yang membentuk Himpunan Mahasiswa Teknik Elektro
          </p>
        </motion.div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {struktur.map((division, index) => (
            <DivisionCard key={division.id} division={division} index={index} />
          ))}
        </div>

        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-card/50 backdrop-blur-sm rounded-full border border-card-border">
            <Users className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              9 Divisi • 50+ Anggota Aktif
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
