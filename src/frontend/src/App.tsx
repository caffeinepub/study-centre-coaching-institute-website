import { useRef } from 'react';
import TopNav from './components/marketing/TopNav';
import HeroSection from './components/marketing/sections/HeroSection';
import AboutTeachersSection from './components/marketing/sections/AboutTeachersSection';
import CourseStructureSection from './components/marketing/sections/CourseStructureSection';
import FeeScheduleSection from './components/marketing/sections/FeeScheduleSection';
import ContactUsSection from './components/marketing/sections/ContactUsSection';
import Footer from './components/marketing/Footer';

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const courseRef = useRef<HTMLElement>(null);
  const feeRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Focus the section for accessibility
    ref.current?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav
        onNavigate={(section) => {
          switch (section) {
            case 'hero':
              scrollToSection(heroRef);
              break;
            case 'about':
              scrollToSection(aboutRef);
              break;
            case 'courses':
              scrollToSection(courseRef);
              break;
            case 'fees':
              scrollToSection(feeRef);
              break;
            case 'contact':
              scrollToSection(contactRef);
              break;
          }
        }}
      />
      
      <main>
        <HeroSection 
          ref={heroRef} 
          onEnrollClick={() => scrollToSection(contactRef)} 
        />
        <AboutTeachersSection ref={aboutRef} />
        <CourseStructureSection ref={courseRef} />
        <FeeScheduleSection ref={feeRef} />
        <ContactUsSection ref={contactRef} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
