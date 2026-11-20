import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import './index.css';

function App() {
  const [activePage, setActivePage] = useState('home');

  const handleSetActivePage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'about':      return <AboutPage setActivePage={handleSetActivePage} />;
      case 'treatments': return <TreatmentsPage setActivePage={handleSetActivePage} />;
      case 'gallery':    return <GalleryPage />;
      case 'blog':       return <BlogPage setActivePage={handleSetActivePage} />;
      default:           return <HomePage setActivePage={handleSetActivePage} />;
    }
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Navbar activePage={activePage} setActivePage={handleSetActivePage} />
      <main>{renderPage()}</main>
      <Footer setActivePage={handleSetActivePage} />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
