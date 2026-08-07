'use client'
import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "./UsVision.css";

gsap.registerPlugin(ScrollTrigger);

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

const AnimatedText = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

// Card horizontal offset ca la Pricing
const CARD_OFFSET_X = ['-90%', '90%', '0%'];

const PILLARS = [
  {
    badge: "( a. )",
    title: "Tehnologie de top mondial",
    impact: "EXCELENȚĂ",
    description: "Microscop dentar de precizie, laser dentar de ultimă generație, scaner intraoral 3Shape TRIOS, radiologie digitală cu doză redusă și software de planificare virtuală — tot ce poate oferi medicina modernă.",
  },
  {
    badge: "( b. )",
    title: "Un mediu cald și steril",
    impact: "CONFORT & SIGURANȚĂ",
    description: "Protocoale riguroase de sterilizare, sisteme de filtrare HEPA și opțiuni de sedare conștientă pentru pacienții anxioși. Siguranța ta este prioritatea noastră absolută.",
  },
  {
    badge: "( c. )",
    title: "Zâmbete armonioase",
    impact: "ESTETICĂ & FUNCȚIE",
    description: "Nu doar tratăm dinții — creăm zâmbete care îmbunătățesc aspectul facial și funcția masticatorie. Colaborăm cu cei mai buni tehnicieni dentari din Europa.",
  },
];

const UsVision = () => {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const labelWipeRef = useRef<HTMLDivElement>(null);
  const stickyWrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !sectionRef.current || !stickyWrapperRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Label wipe
      if (labelWipeRef.current) {
        gsap.set(labelWipeRef.current, { scaleX: 1 });
        gsap.to(labelWipeRef.current, {
          scaleX: 0, duration: 0.55, ease: 'power3.inOut',
          scrollTrigger: { trigger: labelWipeRef.current, start: 'top 90%', toggleActions: 'play none none none', once: true },
        });
      }

      // Calculăm distanța pentru sticky
      const stickyWrapper = stickyWrapperRef.current;
      const container = containerRef.current;
      const section = sectionRef.current;

      if (!stickyWrapper || !container || !section) return;

      // Obține dimensiunile
      const containerRect = container.getBoundingClientRect();
      const wrapperRect = stickyWrapper.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();

      // Poziția inițială relativă la secțiune
      const initialOffset = wrapperRect.top - sectionRect.top;
      // Distanța maximă = înălțimea containerului - înălțimea wrapper-ului - padding-bottom dorit (7em = 112px)
      const maxDistance = containerRect.height - wrapperRect.height - 112; // 112px = 7rem

      // ScrollTrigger pentru efectul sticky
      // Tipat explicit ca ScrollTrigger.Vars pentru a evita eroarea TS
      // "Object literal may only specify known properties, and 'onComplete'
      // does not exist in type 'StaticVars'" — cauzată de inferența greșită
      // de tip pe proprietatea `end` (funcție care întoarce string).
      const stConfig: ScrollTrigger.Vars = {
        trigger: section,
        start: "top top",
        end: () => `+=${maxDistance + initialOffset}`,
        onUpdate: (self) => {
          const progress = self.progress;
          let yOffset = progress * maxDistance;

          // Limitează offset-ul la maxim
          yOffset = Math.min(Math.max(yOffset, 0), maxDistance);

          // Aplică transform
          gsap.set(stickyWrapper, {
            y: yOffset,
            position: 'relative'
          });
        }
      };

      ScrollTrigger.create(stConfig);

      // Cards stagger reveal
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.set(card, { opacity: 0, y: 80 });
        gsap.to(card, {
          opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none', once: true },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted]);

  if (!mounted) {
    return (
      <section className="vision-section-padding" id="valori">
        <div className="vision-section-container"><div style={{ height: '400px' }} /></div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="valori" className="vision-section-padding mask-gradient-wave"
    style={{ background: 'var(--c-dark)', position: 'relative', overflow: 'visible' }}
    >
      {/* Straturile de fundal */}
      <div className="bg-mask-layer" />
      <div className="blend-bottom" />

      <div ref={containerRef} className="vision-section-container" style={{ position: 'relative', zIndex: 10, paddingBottom: '7em' }}>

        {/* Label with wipe effect */}
        <div style={{ position: 'relative', display: 'inline-block', overflow: 'hidden', marginBottom: '40px' }}>
          <span style={{
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#d4663c',
            fontFamily: "'Inter', sans-serif",
            position: 'relative', zIndex: 2,
          }}>
            Valorile noastre
          </span>
          <div
            ref={labelWipeRef}
            style={{ position: 'absolute', inset: 0, background: '#d4663c', transformOrigin: 'left', pointerEvents: 'none', zIndex: 3 }}
          />
        </div>

        {/* Wrapper pentru sticky - controlat de GSAP */}
        <div ref={stickyWrapperRef} className="sticky-wrapper">
          <section className="about-subhero">
            <AnimatedText delay={0.3}>
              <h2>
                La Dental, ne dedicăm exclusiv excelenței în stomatologie.
                Fiecare tratament este personalizat, realizat cu tehnologii de ultimă generație
                și materiale premium, pentru a-ți oferi nu doar un zâmbet perfect,
                ci și încredere deplină în sănătatea și estetica dentară.
              </h2>
            </AnimatedText>
          </section>
        </div>

        {/* Outer: flex row — cards left */}
        <div className="vision-outer">
          <div className="vision-cards-col">
            {PILLARS.map((pillar, i) => (
              <div
                key={i}
                ref={el => { cardRefs.current[i] = el; }}
                className="vision-card-wrapper"
                style={{ width: '100%', transform: `translateX(${CARD_OFFSET_X[i]})`, marginBottom: '2em' }}
              >
                <div className="vision-card">
                  <span className="vision-card__badge">{pillar.badge}</span>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <h3 className="vision-card__title">{pillar.title}</h3>
                      <p className="vision-card__impact">{pillar.impact}</p>
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="vision-card__description">{pillar.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default UsVision;