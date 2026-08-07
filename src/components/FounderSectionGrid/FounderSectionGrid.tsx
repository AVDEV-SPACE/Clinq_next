"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useInView } from 'framer-motion';
import './FounderSectionGrid.css'

const AnimatedH1 = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 style={{ margin: 0, padding: 0 }}>
        <motion.div
          style={{ display: 'inline-block' }}
          initial={{ y: '100%' }}
          animate={isInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay }}
        >
          {children}
        </motion.div>
      </h1>
    </div>
  );
};

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}
function sub(p: number, start: number, end: number) {
  return clamp((p - start) / (end - start));
}

export default function FounderSectionGrid() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const quoteSpans = useRef<HTMLSpanElement[]>([]);
  const descSpans  = useRef<HTMLSpanElement[]>([]);
  const card0 = useRef<HTMLDivElement>(null);
  const card1 = useRef<HTMLDivElement>(null);
  const card2 = useRef<HTMLDivElement>(null);
  const card3 = useRef<HTMLDivElement>(null); // Al 4-lea card din imagine

  const onScroll = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const scrolled = Math.max(0, -wrapper.getBoundingClientRect().top);
    const total    = wrapper.offsetHeight - window.innerHeight;
    const p        = clamp(scrolled / total);

    revealWords(quoteSpans.current, sub(p, 0, 0.40));
    revealWords(descSpans.current,  sub(p, 0.40, 0.70));

    // Distribuția animației pe 4 carduri (câte 25% lățime finală fiecare)
    const p0 = sub(p, 0.60, 0.72); 
    const p1 = sub(p, 0.72, 0.84); 
    const p2 = sub(p, 0.84, 0.96);

    const b0 = 100 - p0 * (100 - 25);
    const b1enter = p0 * 75;
    const b1 = b1enter > 0 ? b1enter - p1 * (b1enter - 25) : 0;
    const b2enter = p1 * 50;
    const b2 = b2enter > 0 ? b2enter - p2 * (b2enter - 25) : 0;
    const b3 = p2 * 25;

    applyCard(card0.current, b0, 1);
    applyCard(card1.current, b1, p0 > 0 ? 1 : 0);
    applyCard(card2.current, b2, p1 > 0 ? 1 : 0);
    applyCard(card3.current, b3, p2 > 0 ? 1 : 0);

  }, []);

  function applyCard(el: HTMLDivElement | null, basisPct: number, opacity: number) {
    if (!el) return;
    el.style.flexBasis = `${Math.max(0, basisPct)}%`;
    el.style.opacity   = String(opacity);
  }

  function revealWords(spans: HTMLSpanElement[], localP: number) {
    if (!spans.length) return;
    const cursor = localP * spans.length;
    spans.forEach((span, i) => {
      if (!span) return;
      const wordP = clamp((cursor - i) / 1.2);
      span.style.opacity = String(0.15 + wordP * 0.85);
    });
  }

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  function makeWords(text: string, refsArr: React.MutableRefObject<HTMLSpanElement[]>) {
    refsArr.current = [];
    return text.split(/(\s+)/).filter(Boolean).map((tok, i) => (
      <span
        key={i}
        ref={(el) => {
          if (el) {
            refsArr.current[i] = el;
            el.style.opacity = "0.15";
          }
        }}
        style={{
          display: "inline",
          whiteSpace: tok.trim() === "" ? "pre" : undefined,
          willChange: "opacity",
        }}
      >
        {tok}
      </span>
    ));
  }

  const cardBaseStyle: React.CSSProperties = {
    flexShrink: 0,
    flexGrow: 0,
    minWidth: 0,
    overflow: "hidden",
    willChange: "flex-basis, opacity",
    boxSizing: "border-box",
  };

  return (
    <div ref={wrapperRef} className="founder-scroll-wrapper">
      <div className="founder-sticky-window">
        <section className="founder-section">
          
          <div className="founder-canvas">
            
            {/* Header de tip revistă */}
            <div className="founder-editorial-header">
              <span className="editorial-tag">ABOUT US</span>
              <span className="editorial-agency">Strategy-Led<br />Design Agency</span>
            </div>

            {/* Grid-ul asimetric central */}
            <div className="founder-container">
              
              {/* Imaginea 1 (Stânga - secundară) */}
              <div className="founder-image-col col-left">
                <div className="founder-image-wrapper aspect-secondary">
                  <Image src="/assets/salon.webp" alt="Cabinet Detaliu" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
                </div>
              </div>

              {/* Coloana de conținut (Mijloc) */}
              <div className="founder-content-col">
                <div className="founder-title-wrapper">
                  <div className="founder-title-line">
                    <AnimatedH1 delay={0.1}>Timeless Interiors</AnimatedH1>
                  </div>
                  <div className="founder-title-line">
                    <AnimatedH1 delay={0.2}>Elevated Living</AnimatedH1>
                  </div>
                </div>

                <div className="founder-quote">
                  <p>
                    {makeWords(
                      `"Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."`,
                      quoteSpans
                    )}
                  </p>
                </div>

                <div className="founder-description">
                  <p>
                    {makeWords(
                      "Dr. Marinescu este membru al Academiei Europene de Estetică Dentară și a tratat peste 5.000 de pacienți, specializându-se în cazuri complexe de reabilitare orală.",
                      descSpans
                    )}
                  </p>
                </div>

                <div className="founder-action-btn">
                  <button className="editorial-btn">Realizările Noastre →</button>
                </div>
              </div>

              {/* Imaginea 2 (Dreapta - principală) */}
              <div className="founder-image-col col-right">
                <div className="founder-image-wrapper aspect-main">
                  <Image src="/assets/happy-patient2.webp" alt="Dr. Marinescu Dan" fill sizes="(max-width: 768px) 100vw, 33vw" priority style={{ objectFit: 'cover' }} />
                </div>
              </div>

            </div>

            {/* Rândul de statistici animat (Jos) */}
            <div className="founder-stats">
              <div ref={card0} className="founder-stat-item" style={{ ...cardBaseStyle, flexBasis: "100%", opacity: 1 }}>
                <span className="founder-stat-value">10+</span>
                <span className="founder-stat-label">Ani de Excelență</span>
              </div>

              <div ref={card1} className="founder-stat-item" style={{ ...cardBaseStyle, flexBasis: "0%", opacity: 0 }}>
                <span className="founder-stat-value">94%</span>
                <span className="founder-stat-label">Satisfacție Pacienți</span>
              </div>

              <div ref={card2} className="founder-stat-item" style={{ ...cardBaseStyle, flexBasis: "0%", opacity: 0 }}>
                <span className="founder-stat-value">43+</span>
                <span className="founder-stat-label">Proiecte Finalizate</span>
              </div>

              <div ref={card3} className="founder-stat-item" style={{ ...cardBaseStyle, flexBasis: "0%", opacity: 0 }}>
                <span className="founder-stat-value">40K+</span>
                <span className="founder-stat-label">Pacienți Fericiți</span>
              </div>
            </div>

          </div>

        </section>
      </div>
    </div>
  );
}