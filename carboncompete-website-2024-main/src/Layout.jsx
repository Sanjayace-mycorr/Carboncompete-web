import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import { Element } from 'react-scroll';
import BackToTop from './components/BackToTop';

const Layout = () => {
  const [showNavbar, setShowNavbar] = useState(true);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY === 0) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
      }
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, []);

  return (
    <main>
      <header className={showNavbar ? "visible" : "hidden"}>
        <Navbar />
      </header>
      <Element name="targetElementBodyTop">
        <Outlet />
      </Element>
      <BackToTop />
      <footer className="mt-32">
        <Footer />
      </footer>
    </main>
  );
};

export default Layout;
