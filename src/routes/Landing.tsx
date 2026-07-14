import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import NexusChat from '../components/common/NexusChat';
import Hero from '../components/landing/Hero';
import PillarsGrid from '../components/landing/PillarsGrid';
import WhyChoose from '../components/landing/WhyChoose';
import RemittanceHighlights from '../components/landing/RemittanceHighlights';
import StatsBand from '../components/landing/StatsBand';
import DownloadCTA from '../components/landing/DownloadCTA';

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="landing" />
      <main className="flex-1">
        <Hero />
        <PillarsGrid />
        <WhyChoose />
        <RemittanceHighlights />
        <StatsBand />
        <DownloadCTA />
      </main>
      <Footer />
      <NexusChat />
    </div>
  );
}
