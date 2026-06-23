'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Users, Calendar, Trophy, Handshake } from 'lucide-react';
import { statistics } from '@/data/statistics';
import { organizationInfo } from '@/data/organization';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  calendar: Calendar,
  trophy: Trophy,
  handshake: Handshake,
};

function AnimatedCounter({
  value,
  suffix = '',
  isInView,
}: {
  value: number;
  suffix?: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (latest) => setCount(Math.floor(latest)),
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function StatCard({
  stat,
  index,
  isInView,
}: {
  stat: (typeof statistics)[0];
  index: number;
  isInView: boolean;
}) {
  const Icon = iconMap[stat.icon] || Users;

  const colors = [
    { bg: 'bg-primary/10', border: 'border-primary/30', text: 'text-primary', icon: 'text-primary' },
    { bg: 'bg-secondary/10', border: 'border-secondary/30', text: 'text-secondary', icon: 'text-secondary' },
    { bg: 'bg-accent/10', border: 'border-accent/30', text: 'text-accent', icon: 'text-accent' },
    { bg: 'bg-primary/10', border: 'border-primary/30', text: 'text-primary', icon: 'text-primary' },
  ];

  const color = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <div
        className={`relative bg-card rounded-2xl border ${color.border} p-8 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10`}
      >
        {/* Background Gradient */}
        <div
          className={`absolute top-0 right-0 w-32 h-32 ${color.bg} rounded-full blur-3xl transform translate-x-8 -translate-y-8 transition-opacity duration-300 opacity-0 group-hover:opacity-100`}
        />

        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl ${color.bg} flex items-center justify-center mb-6 border ${color.border}`}>
          <Icon className={`w-7 h-7 ${color.icon}`} />
        </div>

        {/* Value */}
        <div className={`text-5xl font-bold ${color.text} mb-2 font-display`}>
          <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView={isInView} />
        </div>

        {/* Label */}
        <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>

        {/* Decorative Lines */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:via-primary/50 transition-all duration-500" />
      </div>
    </motion.div>
  );
}

export default function StatisticsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      {/* Circuit Pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            STATISTICS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pencapaian Kami
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Angkatota dan pencapaian yang telah kami raih selama ini
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statistics.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} isInView={isInView} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block px-8 py-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-card-border">
            <p className="text-muted-foreground text-sm">
              <span className="text-primary font-semibold">Est. {organizationInfo.established}</span>
              {' • '}
              <span>{organizationInfo.tagline}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
