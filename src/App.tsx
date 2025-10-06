import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Packages from './components/Packages';
import Stats from './components/Stats';
import BeforeAfter from './components/BeforeAfter';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileNav from './components/MobileNav';
import ScrollProgress from './components/ScrollProgress';
import PageLoader from './components/PageLoader';
import CustomCursor from './components/CustomCursor';
import FloatingElements from './components/FloatingElements';
import SocialProofNotification from './components/SocialProofNotification';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <CustomCursor />
      <FloatingElements />
      <PageLoader />
      <ScrollProgress />
      <SocialProofNotification />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Packages />
      <BeforeAfter />
      <Booking />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <MobileNav />
    </div>
  );
}

export default App;
