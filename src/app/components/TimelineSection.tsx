'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Circle, Clock, ArrowRight } from 'lucide-react';
import { timelineItems } from '@/data/timeline';

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timelineItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle2,
          color: '#22C55E',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary',
          textColor: 'text-primary',
          label: 'Selesai',
        };
      case 'ongoing':
        return {
          icon: Clock,
          color: '#4ADE80',
          bgColor: 'bg-secondary/10',
          borderColor: 'border-secondary',
          textColor: 'text-secondary',
          label: 'Berlangsung',
        };
      default:
        return {
          icon: Circle,
          color: '#94A3B8',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted',
          textColor: 'text-muted-foreground',
          label: 'Akan Datang',
        };
    }
  };

  const config = getStatusConfig(item.status);
  const Icon = config.icon;
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative">
      {/* Connecting Line */}
      <motion.div
        className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full"
        initial={{ height: 0 }}
        animate={{ height: isInView ? '100%' : 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="w-full h-full bg-gradient-to-b from-primary via-secondary to-accent/50" />
      </motion.div>

      {/* Timeline Node */}
      <motion.div
        className="relative z-10 flex items-center justify-center mb-8"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
      >
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${config.bgColor} ${config.borderColor}`}
          style={{ borderColor: `${config.color} !important` }}
        >
          <Icon className="w-6 h-6" style={{ color: config.color }} />
        </div>
      </motion.div>

      {/* Content Card */}
      <motion.div
        className={`relative w-[calc(50%-3rem)] ${isLeft ? 'mr-auto pr-8' : 'ml-auto pl-8'}`}
        initial={{ x: isLeft ? -50 : 50, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : { x: isLeft ? -50 : 50, opacity: 0 }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
      >
        <div className="bg-card rounded-2xl border border-card-border p-6 hover:border-primary/30 transition-all duration-300 group">
          {/* Status Badge */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full mb-3 ${config.bgColor} ${config.textColor}`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: config.color }}
            />
            {config.label}
          </span>

          {/* Date */}
          <p className="text-sm text-muted-foreground mb-2">{item.date}</p>

          {/* Title */}
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

          {/* Arrow */}
          <motion.div
            className="flex items-center gap-1 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ x: -10 }}
            whileHover={{ x: 0 }}
          >
            <span className="text-sm font-medium">Selengkapnya</span>
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TimelineSection() {
  return (
    <section id="program" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/5 to-background" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            PROGRAM KERJA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Roadmap Kegiatan 2026
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Program kerja sepanjang tahun untuk pengembangan organisasi dan anggota
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line on Mobile */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-accent md:block hidden" />

          {/* Mobile Center Line */}
          <div className="absolute left-4 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-accent md:hidden" />

          {/* Timeline Items */}
          <div className="space-y-12 md:pl-0 pl-12">
            {timelineItems.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Bottom Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-card-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">2</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="w-px h-8 bg-card-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">1</div>
              <div className="text-xs text-muted-foreground">Ongoing</div>
            </div>
            <div className="w-px h-8 bg-card-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">2</div>
              <div className="text-xs text-muted-foreground">Upcoming</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
