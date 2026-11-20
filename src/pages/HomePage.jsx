import Hero from '../components/Hero';
import About from '../components/About';
import Treatments from '../components/Treatments';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import DoctorSection from '../components/DoctorSection';
import Contact from '../components/Contact';
import Blog from '../components/Blog';

export default function HomePage({ setActivePage }) {
  // "Book" scrolls to the Contact/booking form section on the same page
  const goToBooking = () => {
    const el = document.getElementById('contact') || document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.open('https://wa.me/917676104362?text=' + encodeURIComponent("Hi, I'd like to book an appointment at Tattva Dental Care"), '_blank');
  };
  const goToAbout = () => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <>
      <Hero onDetailsClick={goToBooking} />
      <About onReadMoreClick={goToAbout} />
      <Treatments />
      <WhyChooseUs />
      <Testimonials />
      <DoctorSection onBookClick={goToBooking} />
      <Contact />
      <Blog setActivePage={setActivePage} />
    </>
  );
}
