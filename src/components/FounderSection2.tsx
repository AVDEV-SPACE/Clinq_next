"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const AnimatedTitle = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: "hidden", display: "inline-block" }}>
      <motion.div
        style={{ display: "inline-block" }}
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}
function sub(p: number, start: number, end: number) {
  return clamp((p - start) / (end - start));
}

export default function FounderSection() {
  const wrapperRef  = useRef<HTMLDivElement>(null);
  const quoteSpans  = useRef<HTMLSpanElement[]>([]);
  const descSpans   = useRef<HTMLSpanElement[]>([]);
  const card0       = useRef<HTMLDivElement>(null);
  const card1       = useRef<HTMLDivElement>(null);
  const card2       = useRef<HTMLDivElement>(null);
  const card3       = useRef<HTMLDivElement>(null);

  const onScroll = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const scrolled = Math.max(0, -wrapper.getBoundingClientRect().top);
    const total    = wrapper.offsetHeight - window.innerHeight;
    const p        = clamp(scrolled / total);

    // Word reveals
    revealWords(quoteSpans.current, sub(p, 0, 0.40));
    revealWords(descSpans.current,  sub(p, 0.35, 0.65));

    // 4 cards animate in sequentially from right
    // p 0.55→0.68  card0 is full width → shrinks, card1 enters
    // p 0.67→0.78  card1 shrinks, card2 enters
    // p 0.77→0.88  card2 shrinks, card3 enters
    // p 0.88→1.00  all settle at 25%

    const p0 = sub(p, 0.55, 0.68); // card0: 100% → 25%
    const p1 = sub(p, 0.66, 0.78); // card1: enters then shrinks
    const p2 = sub(p, 0.77, 0.88); // card2: enters then shrinks
    const p3 = sub(p, 0.87, 1.00); // card3: enters, settles

    const b0 = 100 - p0 * 75;                                          // 100% → 25%
    const b1 = p0 > 0 ? (p0 * 75) - p1 * (p0 * 75 - 25) : 0;        // 0% → ~75% → 25%
    const b2 = p1 > 0 ? (p1 * 50) - p2 * (p1 * 50 - 25) : 0;        // 0% → ~50% → 25%
    const b3 = p2 > 0 ? p3 * 25 : 0;                                   // 0% → 25%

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
        ref={(el) => { if (el) { refsArr.current[i] = el; el.style.opacity = "0.15"; } }}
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

  const cardBase: React.CSSProperties = {
    flexShrink: 0,
    flexGrow: 0,
    minWidth: 0,
    overflow: "hidden",
    willChange: "flex-basis, opacity",
    boxSizing: "border-box",
    padding: "1.25rem 1rem",
    borderRight: "0.5px solid #C8B99A",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative", height: "400vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <section
          style={{
            height: "100%",
            background: "#F5F0E8",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* ── TOP: Image + Content ── */}
          <div style={{ display: "grid", gridTemplateColumns: "45% 55%", flex: 1, minHeight: 0 }}>

            {/* IMAGE */}
            <div style={{ position: "relative", overflow: "hidden" }}>
              <Image
                src="/assets/happy-patient2.webp"
                alt="Dr. Marinescu Dan"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                priority
                style={{ objectFit: "cover" }}
              />
              <span style={{
                position: "absolute", top: "1.5rem", left: "1.5rem",
                fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase",
                color: "#F5F0E8", fontWeight: 500,
              }}>
                Despre Noi
              </span>
            </div>

            {/* CONTENT */}
            <div style={{
              padding: "3rem 3.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "1.2rem",
            }}>
              {/* Tag */}
              <p style={{
                margin: 0,
                fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase",
                color: "#8B7355", fontWeight: 500,
              }}>
                Fondator &amp; Medic Principal
              </p>

              {/* Title */}
              <div>
                <AnimatedTitle delay={0.1}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(2rem, 2.8vw, 3rem)",
                    fontWeight: 400,
                    color: "#2C2416",
                    lineHeight: 1.1,
                  }}>
                    Dr. Marinescu Dan
                  </span>
                </AnimatedTitle>
              </div>

              {/* Quote */}
              <p style={{
                margin: 0,
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "1rem",
                color: "#5C4F3A",
                lineHeight: 1.65,
              }}>
                {makeWords(
                  `"Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."`,
                  quoteSpans
                )}
              </p>

              {/* Description */}
              <p style={{
                margin: 0,
                fontSize: "0.84rem",
                color: "#7A6A52",
                lineHeight: 1.8,
                fontWeight: 300,
              }}>
                {makeWords(
                  "Dr. Marinescu este membru al Academiei Europene de Estetică Dentară și a tratat peste 5.000 de pacienți, specializându-se în cazuri complexe de reabilitare orală.",
                  descSpans
                )}
              </p>

              {/* CTA */}
              <button style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#2C2416", color: "#F5F0E8",
                fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "0.7rem 1.5rem", border: "none", cursor: "pointer",
                fontFamily: "inherit", fontWeight: 500, width: "fit-content",
              }}>
                Află Mai Multe →
              </button>
            </div>
          </div>

          {/* ── BOTTOM: Stats row — animated cards ── */}
          <div style={{
            borderTop: "0.5px solid #C8B99A",
            display: "flex",
            flexWrap: "nowrap",
            overflow: "hidden",
            alignItems: "stretch",
            flexShrink: 0,
          }}>
            <div ref={card0} style={{ ...cardBase, flexBasis: "100%", opacity: 1 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500, color: "#2C2416", whiteSpace: "nowrap" }}>5000+</span>
              <span style={{ fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#8B7355", fontWeight: 500 }}>Pacienți Fericiți</span>
            </div>

            <div ref={card1} style={{ ...cardBase, flexBasis: "0%", opacity: 0 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500, color: "#2C2416", whiteSpace: "nowrap" }}>94%</span>
              <span style={{ fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#8B7355", fontWeight: 500 }}>Satisfacție Clienți</span>
            </div>

            <div ref={card2} style={{ ...cardBase, flexBasis: "0%", opacity: 0 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500, color: "#2C2416", whiteSpace: "nowrap" }}>8</span>
              <span style={{ fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#8B7355", fontWeight: 500 }}>Specialități medicale</span>
            </div>

            <div ref={card3} style={{ ...cardBase, flexBasis: "0%", opacity: 0, borderRight: "none" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500, color: "#2C2416", whiteSpace: "nowrap" }}>4.8★</span>
              <span style={{ fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#8B7355", fontWeight: 500 }}>din 111+ recenzii Google</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}