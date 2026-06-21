import { SiteMeta } from '@/components/SiteMeta';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { UspStrip } from '@/components/sections/UspStrip';
import { About } from '@/components/sections/About';
import { ServicesDatasheet } from '@/components/sections/ServicesDatasheet';
import { Contact } from '@/components/sections/Contact';
import { WorkGrid } from '@/components/sections/WorkGrid';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text font-sans">
      <SiteMeta />
      <Header />
      <main>
        <Hero />
        <UspStrip />
        <About />
        <ServicesDatasheet />
        <WorkGrid />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
