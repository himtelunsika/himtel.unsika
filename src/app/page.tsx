import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import EventsSection from './components/EventsSection';
import EventCalendar from './components/EventCalendar';
import DivisionsSection from './components/DivisionsSection';
import TimelineSection from './components/TimelineSection';
import StatisticsSection from './components/StatisticsSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <EventsSection />
        <EventCalendar />
        <DivisionsSection />
        <TimelineSection />
        <StatisticsSection />
      </main>
      <Footer />
    </div>
  );
}