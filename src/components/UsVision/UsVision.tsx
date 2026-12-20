'use client'
import React, { useRef, useLayoutEffect } from "react";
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

/* Roata circulară (circular slider): cardurile stau pe un cerc mare; scroll-ul învârte roata,
   cardul activ e drept, vecinii se rotesc și coboară pe arc. */
const STEP_DEG = 17.5;       // unghiul dintre două carduri vecine
const RADIUS_VW = 0.95;      // raza roții, relativ la lățimea viewport-ului
const CARD_COLORS = [
  { bg: '#f1ded2', fg: '#1c1009', accent: '#b8481c' },
  { bg: '#e9a47c', fg: '#2a1006', accent: '#662009' },
  { bg: '#c2410c', fg: '#faf7f3', accent: '#fed7aa' },
];

const UsVision = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      const n = cards.length;
      const state = { idx: 0 };

      const layout = () => {
        const vw = window.innerWidth;
        const w = Math.round(Math.min(360, Math.max(270, vw * 0.234)));
        const h = Math.round(w * 1.125);
        const R = vw * RADIUS_VW;
        cards.forEach((card, i) => {
          const off = i - state.idx;
          const a = off * STEP_DEG * (Math.PI / 180);
          const x = R * Math.sin(a);
          const y = R * (1 - Math.cos(a));
          card.style.width = `${w}px`;
          card.style.height = `${h}px`;
          card.style.marginLeft = `${-w / 2}px`;
          card.style.marginTop = `${-h / 2}px`;
          card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(off * STEP_DEG).toFixed(3)}deg)`;
          card.style.zIndex = String(100 - Math.round(Math.abs(off) * 10));
          card.dataset.active = Math.abs(off) < 0.5 ? 'true' : 'false';
        });
      };
      layout();

      const tween = gsap.to(state, {
        idx: n - 1,
        ease: 'none',
        onUpdate: layout,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefresh: layout,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' },
        },
      });

      window.addEventListener('resize', layout);

      // click pe un card vecin → roata se rotește la el
      const handlers = cards.map((card, i) => {
        const fn = () => {
          const st = tween.scrollTrigger;
          if (!st) return;
          const target = st.start + (st.end - st.start) * (i / (n - 1));
          const lenis = (window as any).lenis;
          if (lenis) lenis.scrollTo(target, { duration: 1.1 });
          else window.scrollTo({ top: target, behavior: 'smooth' });
        };
        card.addEventListener('click', fn);
        return fn;
      });

      return () => {
        window.removeEventListener('resize', layout);
        cards.forEach((card, i) => {
          card.removeEventListener('click', handlers[i]);
          card.removeAttribute('style');
          card.removeAttribute('data-active');
        });
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
    <section ref={sectionRef} id="valori" className="vision-runway" aria-label="Valorile clinicii">

      <div className="vision-runway__stage">
        <div className="vision-runway__head">
          <h2 className="vision-runway__title">Valorile noastre</h2>
        </div>

        <div className="vision-runway__wheel">
          <div className="vision-runway__origin">
            {PILLARS.map((pillar, i) => {
              const c = CARD_COLORS[i % CARD_COLORS.length];
              return (
                <div
                  key={pillar.badge}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="wheel-card"
                  style={{ '--wc-bg': c.bg, '--wc-fg': c.fg, '--wc-accent': c.accent } as React.CSSProperties}
                >
                  <div className="wheel-card__inner">
                    <span className="wheel-card__badge">{pillar.badge}</span>
                    <h3 className="wheel-card__title">{pillar.title}</h3>
                    <p className="wheel-card__impact">{pillar.impact}</p>
                    <p className="wheel-card__desc">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* blur + fade pe margini: cardurile nu se mai întrerup brusc */}
        <div className="vision-runway__edge vision-runway__edge--left" aria-hidden="true" />
        <div className="vision-runway__edge vision-runway__edge--right" aria-hidden="true" />
        <div className="vision-runway__edge vision-runway__edge--bottom" aria-hidden="true" />

        <p className="vision-runway__caption" aria-hidden="true">Derulează pentru a roti</p>
      </div>
    </section>
    {/* tranziție de blend spre secțiunea următoare (aceeași culoare de start ca fundalul secțiunii) */}
    <div className="vision-runway__fade" aria-hidden="true" />
    </>
  );
};

export default UsVision;
