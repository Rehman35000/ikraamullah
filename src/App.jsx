import { useState, useEffect } from 'react';
import MatrixRain from './components/MatrixRain';
import BootSequence from './components/BootSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [booted, setBooted] = useState(
    () => sessionStorage.getItem('booted') === 'true',
  );

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <>
      <MatrixRain />
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <div
        className="scanlines"
        style={{
          opacity: booted ? 1 : 0,
          transition: 'opacity 1s ease',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Experience />
          <About />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
        <ChatWidget />
      </div>
    </>
  );
}
