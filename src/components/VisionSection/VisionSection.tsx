'use client'
import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Image from 'next/image';
import Navbar from "../Navbar";
import Footer from "../Footer";
import Link from "next/link";
import "./despre2.css";

// ─── Animated primitives ──────────────────────────────────────────────────────

const AnimatedH1 = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
        <motion.div
          className="h1 gradient-text"
          style={{ display: 'inline-block' }}
          initial={{ y: '100%' }}
          animate={isInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay }}
        >{children}</motion.div>
      </h1>
    </div>
  );
};

const AnimatedH1MultiLine = ({ lines, baseDelay = 0 }: { lines: string[]; baseDelay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="multi-line-titles">
      {lines.map((line, i) => (
        <div key={i} style={{ overflow: 'hidden', marginTop: i === 0 ? '0' : '-1.8rem' }}>
          <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
            <motion.div
              className="h1 gradient-text"
              style={{ display: 'inline-block' }}
              initial={{ y: '100%' }}
              animate={isInView ? { y: 0 } : { y: '100%' }}
              transition={{ duration: 1.4, ease: [0.83, 0, 0.17, 1], delay: baseDelay + i * 0.12 }}
            >{line}</motion.div>
          </h1>
        </div>
      ))}
    </div>
  );
};

const AnimatedText = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1], delay }}
    >{children}</motion.div>
  );
};

// ─── HERO + SUBHERO combined ──────────────────────────────────────────────────
// Layout: full-bleed dark section, editorial split
// Left: giant number counter + tagline (unexpected)
// Right: stacked team grid with parallax
// Bottom: manifesto text bleeds into next section

const HeroCombined = ({ teamMembers1, teamMembers2 }: { teamMembers1: any[]; teamMembers2: any[] }) => {
  const [count, setCount] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Count-up animation for the years number
  useEffect(() => {
    let start = 0;
    const end = 15;
    const duration = 1800;
    const step = duration / end;
    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-combined" ref={heroRef}>
      {/* Noise texture overlay */}
      <div className="hero-noise" />

      {/* Background giant letter */}
      <div className="hero-bg-letter">D</div>

      {/* Top bar */}
      <div className="hero-topbar">
        <span className="hero-tag">● Despre noi</span>
        <span className="hero-tag hero-tag--right">Est. 2009 · Baia Mare</span>
      </div>

      {/* Main grid */}
      <div className="hero-main-grid">

        {/* Left: editorial content */}
        <div className="hero-left">
          <div className="hero-counter-block">
            <span className="hero-counter-num">{count}</span>
            <span className="hero-counter-label">ani de<br/>excelență</span>
          </div>

          <div className="hero-title-stack">
            <AnimatedH1 delay={0.2}>Despre noi</AnimatedH1>
          </div>

          <motion.p
            className="hero-manifesto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay: 0.6 }}
          >
            Zâmbete create cu pasiune, precizie și tehnologie de top — pentru că fiecare pacient merită o capodoperă.
          </motion.p>

          <motion.div
            className="hero-divider-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay: 0.8 }}
          />

          {/* Subhero manifesto — merged here */}
          <motion.div
            className="hero-subtext"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <p>
              La Dental, ne dedicăm exclusiv excelenței în stomatologie.
              Fiecare tratament este personalizat, realizat cu tehnologii de ultimă generație
              și materiale premium — pentru un zâmbet perfect și o încredere deplină.
            </p>
          </motion.div>

          {/* Stats row */}
          <div className="hero-stats-row">
            {[
              { v: "5 000+", l: "Pacienți" },
              { v: "4.8★", l: "din 111+ recenzii Google" },
              { v: "8", l: "Specialități medicale" },
            ].map(({ v, l }, i) => (
              <motion.div
                key={l}
                className="hero-stat-pill"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
              >
                <span className="hero-stat-v">{v}</span>
                <span className="hero-stat-l">{l}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: team mosaic */}
        <div className="hero-right">
          <div className="team-mosaic">
            {[...teamMembers1, ...teamMembers2].slice(0, 6).map((m, i) => (
              <motion.div
                key={m.name}
                className={`mosaic-cell mosaic-cell--${i}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 + i * 0.08 }}
              >
                <div className="mosaic-img-wrap">
                  <Image src={`/assets/${m.img}`} alt={m.name} fill style={{ objectFit: 'cover' }} />
                  <div className="mosaic-overlay" />
                </div>
                <div className="mosaic-info">
                  <span className="mosaic-name">{m.name.split(" ").slice(-1)[0]}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Floating badge */}
          <motion.div
            className="hero-floating-badge"
            initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -8, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.83, 0, 0.17, 1] }}
          >
            <span className="badge-num">6</span>
            <span className="badge-text">medici<br/>specialiști</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span>scroll</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

// ─── VISION DARK SECTION — msport-raptor.com #drivers style ──────────────────
//
// Mechanic:
//   • Outer wrapper is tall (N * 100vh) to provide scroll room
//   • Inner is sticky (position:sticky, top:0, height:100vh)
//   • Giant word "Excelență" rendered as outline text, fixed behind
//   • Each "pillar" (a/b/c) has a card that translates vertically as you scroll
//   • Card enters from bottom, scrolls up through the viewport, exits top
//   • Progress [0→1] drives translateY of each card

interface Pillar {
  label: string;
  title: string;
  body: string;
  index: string;
}

const VISION_OFFSET_X = ['20%', '5%', '40%'];

const PILLARS: Pillar[] = [
  {
    index: "( a. )",
    label: "Excelență",
    title: "Tehnologie de top mondial",
    body: "Microscop dentar de precizie, laser dentar de ultimă generație, scaner intraoral 3Shape TRIOS, radiologie digitală cu doză redusă și software de planificare virtuală — tot ce poate oferi medicina modernă.",
  },
  {
    index: "( b. )",
    label: "Confort & Siguranță",
    title: "Un mediu cald și steril",
    body: "Protocoale riguroase de sterilizare, sisteme de filtrare HEPA și opțiuni de sedare conștientă pentru pacienții anxioși. Siguranța ta este prioritatea noastră absolută.",
  },
  {
    index: "( c. )",
    label: "Estetică & Funcție",
    title: "Zâmbete armonioase",
    body: "Nu doar tratăm dinții — creăm zâmbete care îmbunătățesc aspectul facial și funcția masticatorie. Colaborăm cu cei mai buni tehnicieni dentari din Europa.",
  },
];


const VisionDarkSection = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastP = useRef(-1);

  // Per-pillar card refs for direct DOM mutation
  const cardRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  // Info overlay ref
  const infoRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);

  const N = PILLARS.length;

  const onScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;

      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const scrolled = Math.max(0, -rect.top);
      const total = wrapper.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.max(0, Math.min(1, scrolled / total)) : 0;

      if (Math.abs(p - lastP.current) < 0.0003) return;
      lastP.current = p;

      const segSize = 1 / N;

      PILLARS.forEach((_, i) => {
        const segStart = i * segSize;
        const segEnd = (i + 1) * segSize;
        const localP = Math.max(0, Math.min(1, (p - segStart) / segSize));

        const card = cardRefs.current[i];
        const info = infoRefs.current[i];
        if (!card) return;

        // Card translates from +100vh (below) to -60vh (above)
        const translateY = 100 - localP * 160;
        const opacity = localP < 0.1
          ? localP / 0.1
          : localP > 0.85
            ? 1 - (localP - 0.85) / 0.15
            : 1;

        card.style.transform = `translateY(${translateY}vh)`;
        card.style.opacity = String(opacity);

        // Info block: slide in when localP > 0.35
        if (info) {
          const infoP = Math.max(0, Math.min(1, (localP - 0.35) / 0.3));
          info.style.transform = `translateY(${(1 - infoP) * 30}px)`;
          info.style.opacity = String(infoP);
        }
      });
    });
  }, [N]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onScroll]);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', height: `${N * 100 + 100}vh` }}>
      <div className="vision-sticky">
        <section className="vision-dark-section" style={{ height: '100%', padding: 0 }}>
          <div className="vision-dark-section__noise" />

          {/* Giant outline word — fixed behind */}
          <div className="vision-bg-word" aria-hidden>Excelență</div>

          {/* Section label top-left */}
          <div className="vision-section-label">
            <span>Valorile noastre</span>
          </div>

          {/* Pillar counter top-right */}
          <div className="vision-counter">
            {PILLARS.map((_, i) => (
              <span key={i} className="vision-counter__dot" />
            ))}
          </div>

          {/* Flex outer matching Pricing layout */}
          <div className="vision-outer">
            {/* Cards column (centered, staggered offsets) */}
            <div className="vision-cards-col">
              {PILLARS.map((pillar, i) => (
                <div
                  key={i}
                  className="vision-card-wrapper"
                  style={{ transform: `translateX(${VISION_OFFSET_X[i]})` }}
                >
                  <div
                    ref={(el) => { cardRefs.current[i] = el; }}
                    className="vision-card"
                    style={{
                      transform: 'translateY(40vh)',
                      opacity: 0.9,
                      willChange: 'transform, opacity',
                    }}
                  >
                    <div className={`vision-card__visual vision-card__visual--${i}`}>
                      <div className="vision-card__index">{pillar.index}</div>
                    </div>

                    <div
                      ref={(el) => { infoRefs.current[i] = el; }}
                      className="vision-card__info"
                      style={{ opacity: 0, transform: 'translateY(30px)', willChange: 'opacity, transform' }}
                    >
                      <div className="vision-card__label">{pillar.label}</div>
                      <h2 className="vision-card__title">{pillar.title}</h2>
                      <p className="vision-card__body">{pillar.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky title on the right */}
            <div className="vision-title-sticky">
              <div className="vision-title-grid">
                <AnimatedH1MultiLine lines={["Zâmbetul", "tău merită"]} baseDelay={0.2} />
                <AnimatedH1MultiLine lines={["cel mai bun", "tratament"]} baseDelay={0.6} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// ─── HOVERS — redesigned as editorial accordion ───────────────────────────────
// Instead of boring columns, we do a single full-width list
// with large numbered items that expand on hover revealing content
// Left: index number (giant, gradient)
// Center: category name
// Right: items as inline tags

interface HoverSection {
  num: string;
  category: string;
  items: string[];
}

const HOVER_SECTIONS: HoverSection[] = [
  {
    num: "01",
    category: "Premii & Recunoaștere",
    items: ["Excelentă în îngrijire", "Recenzii 4.8★ pacienți", "Echipă specializată", "Tehnologie modernă", "Siguranță maximă"],
  },
  {
    num: "02",
    category: "Standarde de calitate",
    items: ["Materiale certificate premium", "Echipamente de top", "Protocoale verificate", "Documentație completă", "Urmărire pe termen lung"],
  },
  {
    num: "03",
    category: "Prezenți În Media",
    items: ["Forbes România", "Ziarul Financiar", "Digi24 – Sănătate", "Unica.ro", "Elle România"],
  },
  {
    num: "04",
    category: "Urmărește-ne",
    items: ["Instagram", "Facebook", "TikTok", "YouTube", "WhatsApp"],
  },
];

const HoversSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="hovers-editorial">
      <div className="hovers-editorial__header">
        <AnimatedText delay={0.1}>
          <span className="hovers-label">Recunoaștere & Prezență</span>
        </AnimatedText>
      </div>

      <div className="hovers-editorial__list">
        {HOVER_SECTIONS.map((section, i) => {
          const isOpen = openIdx === i;
          return (
            <div
              key={section.num}
              className={`hovers-item ${isOpen ? 'hovers-item--open' : ''}`}
              onClick={() => setOpenIdx(isOpen ? null : i)}
            >
              {/* Row */}
              <div className="hovers-item__row">
                <span className="hovers-item__num">{section.num}</span>
                <span className="hovers-item__category">{section.category}</span>
                <span className="hovers-item__count">{section.items.length} intrări</span>
                <span className="hovers-item__arrow">{isOpen ? '−' : '+'}</span>
              </div>

              {/* Expanded content */}
              <motion.div
                className="hovers-item__body"
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.55, ease: [0.83, 0, 0.17, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <div className="hovers-item__tags">
                  {section.items.map((item, j) => (
                    <motion.span
                      key={item}
                      className="hovers-tag"
                      initial={{ opacity: 0, y: 10 }}
                      animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: j * 0.06, duration: 0.4, ease: [0.83, 0, 0.17, 1] }}
                    >
                      {item}
                      <svg width="10" height="10" viewBox="0 0 14 14" fill="none" style={{ marginLeft: 6 }}>
                        <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// ─── CTA Final ────────────────────────────────────────────────────────────────
const CtaFinal = () => (
  <section className="about-cta-final">
    <div className="about-cta-final-inner">
      <motion.h2
        className="about-cta-final-title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay: 0.1 }}
      >
        Zâmbetul tău pe<br /><em>mâini sigure</em>
      </motion.h2>
      <motion.div
        className="about-cta-final-right"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1], delay: 0.25 }}
      >
        <p className="about-cta-final-sub">
          Programare online simplă · Răspuns în mai puțin de 2 ore
        </p>
        <div className="about-cta-final-btns">
          <Link href="/Prog-custom" className="about-cta-btn-primary">
            Programare online
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </motion.div>
    </div>

    <div className="about-cta-final-stats">
      {[
        { value: "5 000+", label: "Pacienți tratați", desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră." },
        { value: "15+",    label: "Ani de experiență", desc: "Echipa noastră are peste 15 ani de experiență în stomatologie." },
        { value: "4.8★",    label: "din 111+ recenzii Google", desc: "Recenziile reflectă angajamentul față de excelență și îngrijirea personalizată." },
      ].map(({ value, label, desc }, i) => (
        <motion.div
          key={label}
          className="about-cta-stat"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
        >
          <span className="about-cta-stat-value">{value}</span>
          <span className="about-cta-stat-label">{label}</span>
          <p className="about-cta-stat-desc">{desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

// ─── Main page ────────────────────────────────────────────────────────────────
const VisionSection = () => {
  // TODO: Adaugă medicii reali cu titlurile verificate și recunoscute de Ministerul Sănătății (Art. 16 Cod Deontologic CMSR)
  const teamMembers1 = [
    { name: "Dr. Marinescu Dan", spec: "Medic Stomatolog", img: "doctor.jpg" },
  ];

  const teamMembers2 = [];

  return (
    <div className="about-page">
      <Navbar />
      <HeroCombined teamMembers1={teamMembers1} teamMembers2={teamMembers2} />
      <VisionDarkSection />
      <HoversSection />
      <CtaFinal />
      <Footer />
    </div>
  );
};

export default VisionSection;