'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const lenisRef = useRef(null);
  const isInitialMount = useRef(true);

  // SmoothScroll (Lenis) - păstrat intact
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      normalizeWheel: true,
      infinite: false,
    });
    
    lenisRef.current = lenis;
    window.lenis = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      window.lenis = null;
    };
  }, []);

  // ScrollToTop la fiecare schimbare de rută - FĂRĂ a afecta Lenis
  useEffect(() => {
    // Skip la mount-ul inițial (prima încărcare)
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const scrollToTop = () => {
      // 1. Folosim Lenis pentru scroll smooth la top
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { 
          immediate: false, // păstrăm smooth scroll
          duration: 0.8,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
      } else {
        // 2. Fallback pentru cazul în care Lenis nu este disponibil
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // 3. Forțăm și DOM scroll pentru siguranță
      requestAnimationFrame(() => {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
    };

    // Executăm imediat când se schimbă ruta
    scrollToTop();

    // Executăm din nou după un delay mic pentru siguranță
    const timer = setTimeout(scrollToTop, 50);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Adăugăm și un event listener pentru încărcarea completă a paginii
  useEffect(() => {
    const handleLoad = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    };

    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <div className="page-transition-wrapper">
      {children}
    </div>
  );
}