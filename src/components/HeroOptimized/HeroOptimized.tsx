'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HeroBackdrop from '../HeroBackdrop/HeroBackdrop';
import './HeroOptimized.css';

/* Imaginea de fundal a hero-ului. Schimb-o de aici — e singurul loc
   unde apare. Trebuie să fie o imagine lată, cu zonă „liniștită" jos,
   fiindcă acolo stau titlul și paragraful. */
const HERO_IMAGE = '/assets/hero-salon.jpg';

const TITLE_LINES = ['Sănătatea', 'zâmbetului tău'];

const EASE_OUT = [0.77, 0, 0.175, 1] as const;

export default function HeroOptimized() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <section className="hero-opt hero-bd-host">
      <HeroBackdrop src={HERO_IMAGE} />

      <div className="hero-opt-inner">
        <div className="hero-opt-copy">
          <h1 className="hero-opt-title">
            {TITLE_LINES.map((line, i) => (
              <span key={line} className="hero-opt-line">
                <motion.span
                  className="h1 gradient-text h1-hero"
                  initial={{ y: '100%' }}
                  animate={ready ? { y: 0 } : { y: '100%' }}
                  transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.1 + i * 0.15 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-opt-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 }}
          >
            Servicii stomatologice premium, îngrijire și profesionalism
            pentru zâmbetul tău perfect
          </motion.p>
        </div>
      </div>
    </section>
  );
}
