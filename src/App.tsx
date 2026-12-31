import { AudienceAndWhySection } from './components/AudienceAndWhySection';
import { CinematicScrollFilm } from './components/CinematicScrollFilm';
import { ContactSection } from './components/ContactSection';
import { DashboardSection } from './components/DashboardSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { WhiteLabelShowcase } from './components/WhiteLabelShowcase';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#060B11]">
      <Navbar />
      <main>
        <HeroSection />
        <CinematicScrollFilm />
        <ServicesSection />
        <WhiteLabelShowcase />
        <DashboardSection />
        <ProcessSection />
        <AudienceAndWhySection />
        <ContactSection />
      </main>
    </div>
  );
}
