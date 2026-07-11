import { useEffect, useState } from 'react';
import { AppointmentDialog } from './components/AppointmentDialog';
import { Contacts } from './components/Contacts';
import { DoctorProfile } from './components/DoctorProfile';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PatientJourney } from './components/PatientJourney';
import { PatientNeeds } from './components/PatientNeeds';
import { Services } from './components/Services';

function useSectionReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return () => root.classList.remove('js');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove('js');
    };
  }, []);
}

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('surgical-excision');

  useSectionReveal();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <Header onOpenBooking={() => setIsBookingOpen(true)} />
      <main id="main">
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <PatientNeeds onSelectService={setSelectedServiceId} />
        <Services
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          onOpenBooking={() => setIsBookingOpen(true)}
        />
        <DoctorProfile />
        <PatientJourney />
        <FaqSection />
        <Contacts onOpenBooking={() => setIsBookingOpen(true)} />
      </main>
      <Footer />
      <AppointmentDialog open={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
