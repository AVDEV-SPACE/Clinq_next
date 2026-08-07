"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import './FounderSectionGrid2.css';

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL LOGIC
//
// Wrapper = 400vh tall → gives scroll room
// Inner   = sticky 100vh → stays pinned while user scrolls through 400vh
//
// Progress p [0 → 1] drives everything:
//
//  p 0.00→0.40  — quote words reveal one by one
//  p 0.40→0.70  — description words reveal one by one
//
//  Cards use flex-shrink / flex-grow in a hidden-overflow container:
//  p 0.60→0.75  — card 0 shrinks  → card 1 slides in from right
//  p 0.75→0.88  — card 1 shrinks  → card 2 slides in from right
//  p 0.88→1.00  — card 2 settles, all three equal width
// ─────────────────────────────────────────────────────────────────────────────
const AnimatedH1 = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 style={{ margin: 0, padding: 0 }}>
        <motion.div
          className="gradient-text"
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

export default function FounderSectionGrid  () {  const wrapperRef = useRef<HTMLDivElement>(null);
  const quoteSpans = useRef<HTMLSpanElement[]>([]);
  const descSpans  = useRef<HTMLSpanElement[]>([]);
  const card0 = useRef<HTMLDivElement>(null);
  const card1 = useRef<HTMLDivElement>(null);
  const card2 = useRef<HTMLDivElement>(null);

  const onScroll = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const scrolled = Math.max(0, -wrapper.getBoundingClientRect().top);
    const total    = wrapper.offsetHeight - window.innerHeight;
    const p        = clamp(scrolled / total);

    // Word reveals
    revealWords(quoteSpans.current, sub(p, 0, 0.40));
    revealWords(descSpans.current,  sub(p, 0.40, 0.70));

    // Card animation phases
    const p0 = sub(p, 0.60, 0.76); // card0 shrinks: 100% → 33.33%
    const p1 = sub(p, 0.74, 0.90); // card1 shrinks: 66.66% → 33.33%

    // card0: full width at start, shrinks to 1/3
    const b0 = 100 - p0 * (100 - 33.33);

    // card1: slides in as card0 shrinks (takes freed space), then shrinks itself
    const b1enter = p0 * 66.66;
    const b1 = b1enter > 0
      ? b1enter - p1 * (b1enter - 33.33)
      : 0;

    // card2: slides in as card1 shrinks, settles at 1/3
    const b2 = p1 * 33.33;

    applyCard(card0.current, b0, 1);
    applyCard(card1.current, b1, p0 > 0 ? 1 : 0);
    applyCard(card2.current, b2, p1 > 0 ? 1 : 0);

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

  function makeWords(
    text: string,
    refsArr: React.MutableRefObject<HTMLSpanElement[]>
  ) {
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
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative", height: "400vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <section
          className="founder-section"
          style={{ height: "100%", display: "flex", alignItems: "center", margin: 0 }}
        >
          <div className="founder-container">

            {/* Image */}
            <div className="founder-image-col">
              <div className="founder-image-wrapper">
                <Image src="/assets/happy-patient2.webp" alt="Dr. Marinescu Dan" fill sizes="(max-width: 768px) 100vw, 50vw" priority style={{ objectFit: 'cover' }} />
              </div>
            </div>

            {/* Content */}
            <div className="founder-content-col">

              <div className="founder-title-wrapper">
                <div className="founder-title-line1">
                <AnimatedH1 delay={0.2}>
                  <span style={{ fontSize: '4rem', display: 'inline-block' }}>Dr. Marinescu Dan</span>
                </AnimatedH1>
                </div>
              </div>

              <div className="founder-quote">
                <p style={{ margin: 0 }}>
                  {makeWords(
                    `"Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."`,
                    quoteSpans
                  )}
                </p>
              </div>

              <div className="founder-description">
                <p style={{ margin: 0 }}>
                  {makeWords(
                    "Dr. Marinescu este membru al Academiei Europene de Estetică Dentară și a tratat peste 5.000 de pacienți, specializându-se în cazuri complexe de reabilitare orală.",
                    descSpans
                  )}
                </p>
              </div>

              {/*
                Stats row:
                  - overflow:hidden clips cards before they slide in
                  - gap:0 so flex-basis math is exact (we bake gap via padding on cards)
                  - card0 starts at flexBasis:100%, card1 and card2 start at 0%
              */}
              <div
                className="founder-stats"
                style={{
                  display: "flex",
                  flexWrap: "nowrap",
                  gap: 0,
                  overflow: "hidden",
                  alignItems: "stretch",
                  width: "100%",
                }}
              >
                <div
                  className="founder-stat-item"
                  ref={card0}
                  style={{ ...cardBaseStyle, flexBasis: "100%", opacity: 1, marginRight: "1rem" }}
                >
                  <span className="founder-stat-value">5000+</span>
                  <span className="founder-stat-label">Pacienți Fericiți</span>
                </div>

                <div
                  className="founder-stat-item"
                  ref={card1}
                  style={{ ...cardBaseStyle, flexBasis: "0%", opacity: 0, marginRight: "1rem" }}
                >
                  <span className="founder-stat-value">8</span>
                  <span className="founder-stat-label">Specialități medicale</span>
                </div>

                <div
                  className="founder-stat-item"
                  ref={card2}
                  style={{ ...cardBaseStyle, flexBasis: "0%", opacity: 0 }}
                >
                  <span className="founder-stat-value">4.8★</span>
                  <span className="founder-stat-label">din 111+ recenzii Google</span>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

