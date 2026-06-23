'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { X, Calendar as CalendarIcon } from 'lucide-react';
import { calendarEvents } from '@/data/calendar';

interface EventModalProps {
  event: {
    title: string;
    date: string;
    color: string;
  } | null;
  onClose: () => void;
}

function EventModal({ event, onClose }: EventModalProps) {
  if (!event) return null;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="relative bg-card rounded-2xl border border-card-border p-6 max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: `${event.color}20` }}
        >
          <CalendarIcon className="w-6 h-6" style={{ color: event.color }} />
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2">{event.title}</h3>
        <p className="text-muted-foreground mb-6">{formatDate(event.date)}</p>

        <motion.button
          className="w-full py-3 text-foreground font-medium rounded-xl border border-card-border hover:border-primary/50 hover:bg-card transition-all duration-300"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          Detail Acara
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default function EventCalendar() {
  const [selectedEvent, setSelectedEvent] = useState<{
    title: string;
    date: string;
    color: string;
  } | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const calendarRef = useRef<FullCalendar>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleEventClick = (info: { event: { title: string; startStr: string; backgroundColor: string } }) => {
    const calendarEvent = calendarEvents.find((e) => e.title === info.event.title);
    setSelectedEvent({
      title: info.event.title,
      date: info.event.startStr,
      color: calendarEvent?.color || '#22C55E',
    });
  };

  const events = calendarEvents.map((event) => ({
    title: event.title,
    date: event.date,
    backgroundColor: event.color,
    borderColor: event.color,
    textColor: '#0F172A',
  }));

  if (!isMounted) {
    return (
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-96 bg-card/50 rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="calendar" className="py-24 relative">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
              EVENT CALENDAR
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Kalender Acara
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Lihat semua jadwal acara dan kegiatan HME dalam kalender interaktif
            </p>
          </motion.div>

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl border border-card-border p-4 sm:p-6 shadow-xl shadow-primary/5"
          >
            <FullCalendar
              ref={calendarRef}
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek',
              }}
              events={events}
              eventClick={handleEventClick}
              height="auto"
              aspectRatio={1.8}
              eventDisplay="block"
              eventTimeFormat={{
                hour: 'numeric',
                minute: '2-digit',
                meridiem: 'short',
              }}
              dayMaxEvents={3}
              moreLinkClick="popover"
              nowIndicator={true}
              firstDay={1}
            />
          </motion.div>
        </div>
      </section>

      {/* Event Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </>
  );
}
