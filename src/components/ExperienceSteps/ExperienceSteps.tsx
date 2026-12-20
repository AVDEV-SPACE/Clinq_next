'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ExperienceSteps.css';

gsap.registerPlugin(ScrollTrigger);

/* Breakpoint unic, folosit și în JS (gsap.matchMedia) și implicit în CSS:
   starea „pinned" trăiește DOAR sub clasa .exp-stage--pinned, pusă de
   matchMedia. Așa CSS-ul de layout nu poate diverge de starea JS la resize,
   DevTools responsive sau rotirea telefonului. */
const BP = 900;

const TITLE_LINES = ['Experiența ta,', 'pas cu pas'];

/* Imaginile sunt aici, într-un singur loc — schimbă-le de la `image`. */
const STEPS = [
  {
    number: '01',
    title: 'Pașaportul dentar',
    desc: 'Primești propriul pașaport dentar digital, cu toate înregistrările, într-o aplicație de telefon.',
    image: '/assets/dental_patient.avif',
    alt: 'Pacient în cabinet, cu fișa digitală',
  },
  {
    number: '02',
    title: 'Design 3D',
    desc: 'Măsurători exacte, apoi un design 3D al zâmbetului tău. Îl vezi și îl probezi chiar atunci.',
    image: '/assets/services4.webp',
    alt: 'Scanare și design 3D al zâmbetului',
  },
  {
    number: '03',
    title: 'Execuția',
    desc: 'Un arhitect de tratament dedicat urmărește fiecare etapă, de la primul pas până la rezultatul final.',
    image: '/assets/doctor.jpg',
    alt: 'Medic în timpul tratamentului',
  },
];

/* Titlu animat rând cu rând — aceeași rețetă ca AnimatedH1MultiLine din
   HeroCases1: fiecare linie într-un wrapper cu overflow hidden, textul urcă
   de la y:100% la 0, cu stagger. */
function AnimatedTitle({ lines }: { lines: string[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <h2 ref={ref} className="exp-title">
      {lines.map((line, i) => (
        <span key={line} className="exp-title-line">
          <motion.span
            className="gradient-text"
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : { y: '100%' }}
            transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay: i * 0.18 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

export default function ExperienceSteps() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !sectionRef.current) return;

    /* Lenis (din ClientLayout) conduce scroll-ul; fără asta ScrollTrigger
       află de poziția nouă cu un cadru întârziere și pin-ul tremură. */
    const lenis = (window as unknown as { lenis?: { on: Function; off: Function } }).lenis;
    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis?.on('scroll', syncScrollTrigger);

    const ctx = gsap.context(() => {
      const panels = panelsRef.current.filter(Boolean) as HTMLDivElement[];
      const stage = stageRef.current;
      if (panels.length !== STEPS.length || !stage) return;

      /* matchMedia se re-evaluează singur la orice traversare de breakpoint și
         revertează tween-urile din ramura părăsită — altfel set-urile de
         desktop (autoAlpha:0 pe panourile 2–3 + pin-spacer) ar rămâne active
         peste layout-ul mobil. */
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: `(min-width: ${BP + 1}px)`,
          isMobile: `(max-width: ${BP}px)`,
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (mmCtx) => {
          const { isDesktop, reduceMotion } = mmCtx.conditions as {
            isDesktop: boolean; isMobile: boolean; reduceMotion: boolean;
          };

          /* Reduced motion: conținut complet, static, în flux — fără pin. */
          if (reduceMotion) return;

          if (isDesktop) {
            stage.classList.add('exp-stage--pinned');

            /* Starea de plecare: pasul 1 vizibil, restul ascunse. Conținutul
               fiecărui panou e vizibil odată cu panoul lui — nu mai are un
               trigger separat care poate să nu se declanșeze și să lase textul
               invizibil. */
            gsap.set(panels[0], { autoAlpha: 1, yPercent: 0 });
            gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 6 });

            /* Distanța de scroll în PIXELI, printr-o funcție: `+=300%` se
               rezolvă față de înălțimea trigger-ului măsurată la creare, iar
               dacă aceasta e alta decât cea finală, cei 3 pași se comprimă în
               foarte puțin scroll și pare că sare direct la ultimul.
               Funcția e recalculată la fiecare refresh (invalidateOnRefresh). */
            const scrollLength = () => window.innerHeight * STEPS.length;

            const HOLD = 1;   // cât stă un pas pe ecran
            const FADE = 0.6; // cât durează trecerea la următorul

            const master = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: () => '+=' + scrollLength(),
                pin: true,
                pinSpacing: true,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
                  if (counterRef.current) counterRef.current.textContent = STEPS[idx].number;
                },
              },
            });

            /* Segmente egale și explicite: HOLD pe pasul i, apoi crossfade
               către i+1. Fără timeline-uri imbricate și fără `fromTo` cu
               immediateRender, care aplicau stările de start la construirea
               timeline-ului și lăsau panouri ascunse. */
            for (let i = 0; i < STEPS.length - 1; i++) {
              const cur = panels[i];
              const next = panels[i + 1];

              master.to({}, { duration: HOLD });

              master.to(cur, { autoAlpha: 0, yPercent: -6, duration: FADE });
              master.to(next, { autoAlpha: 1, yPercent: 0, duration: FADE }, '<');

              /* text și imagine intră ușor decalat, în același interval */
              const copy = next.querySelector('.exp-panel-copy');
              const media = next.querySelector('.exp-panel-media');
              if (copy) master.fromTo(copy, { yPercent: 10 }, { yPercent: 0, duration: FADE, immediateRender: false }, '<');
              if (media) master.fromTo(media, { yPercent: 14 }, { yPercent: 0, duration: FADE, immediateRender: false }, '<0.08');
            }

            master.to({}, { duration: HOLD });

            if (progressFillRef.current) {
              gsap.set(progressFillRef.current, { scaleX: 0, transformOrigin: 'left center' });
              gsap.to(progressFillRef.current, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top top',
                  end: () => '+=' + scrollLength(),
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              });
            }

            return () => { stage.classList.remove('exp-stage--pinned'); };
          }

          /* Mobil: fără pin — panourile curg normal, fiecare cu reveal propriu.
             ScrollTrigger-ul e atașat direct tween-ului, deci dacă panoul e deja
             în viewport la încărcare animația rulează imediat, nu rămâne ascuns. */
          panels.forEach((panel) => {
            gsap.fromTo(
              panel,
              { autoAlpha: 0, y: 28 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: { trigger: panel, start: 'top 85%', once: true },
              }
            );
          });
        }
      );

      /* Fonturile și imaginile se încarcă async și schimbă înălțimile; fără
         refresh, pozițiile de start/end ale pin-ului rămân cele calculate pe
         layout-ul incomplet. */
      const refresh = () => ScrollTrigger.refresh();
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(refresh);
      }
      sectionRef.current?.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', refresh, { once: true });
      });
      window.addEventListener('load', refresh, { once: true });
    }, sectionRef);

    return () => {
      lenis?.off('scroll', syncScrollTrigger);
      ctx.revert();
    };
  }, [mounted]);

  return (
    <section ref={sectionRef} className="exp-section">
      <div className="exp-container">
        <AnimatedTitle lines={TITLE_LINES} />

        <div ref={stageRef} className="exp-stage">
          {/* counter + progres — vizibile doar în modul pinned */}
          <div className="exp-stage-head">
            <div className="exp-stage-counter">
              <span ref={counterRef}>01</span> / 0{STEPS.length}
            </div>
            <div className="exp-progress-track">
              <div ref={progressFillRef} className="exp-progress-fill" />
            </div>
          </div>

          {STEPS.map((step, i) => (
            <div key={step.number} className="exp-panel" ref={(el) => { panelsRef.current[i] = el; }}>
              {/* stânga: titlu + descriere, în coloană */}
              <div className="exp-panel-copy">
                <h3 className="exp-panel-title">{step.title}</h3>
                <p className="exp-panel-desc">{step.desc}</p>
              </div>

              {/* dreapta: imaginea aferentă pasului */}
              <div className="exp-panel-media">
                <img src={step.image} alt={step.alt} loading="lazy" decoding="async" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
