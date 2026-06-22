'use client'

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

// Hook pentru detectarea vizibilității în viewport
const useVisibleInViewport = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTriggered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const rect = entry.boundingClientRect;
          const windowHeight = window.innerHeight;
          
          const isInViewableArea = 
            rect.top < windowHeight * 0.75 && 
            rect.bottom > windowHeight * 0.1;
          
          if (entry.isIntersecting && 
              entry.intersectionRatio > 0.4 && 
              isInViewableArea && 
              !hasTriggered) {
            setIsVisible(true);
            setHasTriggered(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: '0px 0px -15% 0px'
      }
    );

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [hasTriggered]);

  return [ref, isVisible];
};

// Titlu animat care urcă de jos
const AnimatedTitle = ({ children, className = "", delay = 0 }) => {
  const [ref, isVisible] = useVisibleInViewport();

  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      <motion.div
        className={className}
        initial={{ y: '100%', opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{
          duration: 1,
          ease: [0.83, 0, 0.17, 1],
          delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Subtitlu animat cu fade + slide
const AnimatedSubtitle = ({ children, delay = 0.2 }) => {
  const [ref, isVisible] = useVisibleInViewport();

  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

// Text animat cu fade
const AnimatedText = ({ children, delay = 0 }) => {
  const [ref, isVisible] = useVisibleInViewport();

  return (
    <motion.div
      ref={ref}
      initial={{ y: 20, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

// Imagine cu parallax și scale animation
const ParallaxImage = ({ src, alt, index = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTriggered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const rect = entry.boundingClientRect;
          const windowHeight = window.innerHeight;
          
          const isInViewableArea = 
            rect.top < windowHeight * 0.75 && 
            rect.bottom > windowHeight * 0.1;
          
          if (entry.isIntersecting && 
              entry.intersectionRatio > 0.3 && 
              isInViewableArea && 
              !hasTriggered) {
            setIsVisible(true);
            setHasTriggered(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
        rootMargin: '0px 0px -10% 0px'
      }
    );

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [hasTriggered]);

  return (
    <motion.div
      ref={ref}
      className="article-grid-item"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={isVisible ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: index * 0.15,
      }}
    >
      <motion.div
        className="parallax-image-wrapper"
        style={{ y, position: 'relative' }}
      >
        <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
      </motion.div>
    </motion.div>
  );
};

// Heading 2 animat
const AnimatedH2 = ({ children, delay = 0 }) => {
  const [ref, isVisible] = useVisibleInViewport();

  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      <motion.h2
        initial={{ y: '100%', opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.83, 0, 0.17, 1],
          delay,
        }}
      >
        {children}
      </motion.h2>
    </div>
  );
};

export default function ArticleContent({ article }) {
  return (
    <>
      {/* HERO SECTION - animat */}
      <section className="article-hero">
        <div className="section-hero">
          <AnimatedTitle className="article-title" delay={0.1}>
            <h1 className="gradient-text">{article.title}</h1>
          </AnimatedTitle>
          <AnimatedSubtitle delay={0.3}>
            <h3 className="article-subtitle">{article.excerpt}</h3>
          </AnimatedSubtitle>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <main className="article-content">
        <div className="article-wrapper">
          
          {/* Data și tag-uri - animate */}
          <AnimatedText delay={0.1}>
            <div className="article-date">
              {article.tags?.length > 0 && (
                <>
                  <span className="divider">•</span>
                  <div className="article-tags">
                    {article.tags.map((tag) => (
                      <span key={tag} className="article-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </AnimatedText>

          {/* Text introductiv - animat */}
          <AnimatedText delay={0.2}>
            <div className="intro-text">
              În acest articol vei descoperi cele mai importante aspecte ale {article.tags?.[0] || 'stomatologiei moderne'}, 
              prezentate într-un mod clar și accesibil pentru toți.
            </div>
          </AnimatedText>

          {/* Prima secțiune de imagini cu parallax - ROW 1 */}
          <div className="article-images-row first-row">
            <ParallaxImage 
              src="/assets/patient.avif" 
              alt="Pacient în tratament"
              index={0}
            />
            <ParallaxImage 
              src="/assets/doctor2.jfif" 
              alt="Doctor stomatolog"
              index={1}
            />
          </div>

          {/* Conținut text - animat */}
          <div className="article-text-content">
            <AnimatedH2 delay={0.1}>Introducere</AnimatedH2>
            <AnimatedText delay={0.2}>
              <p>
                Stomatologia modernă a cunoscut o evoluție remarcabilă în ultimii ani, iar tehnologiile actuale 
                permit tratamente mai precise, mai rapide și mai puțin invazive decât niciodată.
              </p>
            </AnimatedText>
            <AnimatedText delay={0.3}>
              <p>
                În acest articol, vom explora în detaliu principiile și beneficiile {article.tags?.[0] || 'stomatologiei avansate'}, 
                oferind informații complete pentru cei care doresc să își îngrijească sănătatea dentară.
              </p>
            </AnimatedText>

            <AnimatedH2 delay={0.1}>Beneficii și Avantaje</AnimatedH2>
            <AnimatedText delay={0.2}>
              <p>
                Una dintre cele mai mari realizări ale medicinei dentare contemporane este reducerea semnificativă a disconfortului 
                asociat procedurilor stomatologice. Anesteziile moderne sunt extrem de eficiente și cu efecte secundare minime.
              </p>
            </AnimatedText>
            <AnimatedText delay={0.3}>
              <ul>
                <li>Tehnologie digitală de diagnostic</li>
                <li>Tratamente minim invazive</li>
                <li>Materiale biocompatibile de ultimă generație</li>
                <li>Recuperare rapidă și confortabilă</li>
              </ul>
            </AnimatedText>

            <AnimatedText delay={0.4}>
              <p>
                Aceste avansuri tehnologice nu fac doar tratamentele mai puțin stresante, ci și cresc semnificativ rata de succes 
                și durabilitatea rezultatelor pe termen lung.
              </p>
            </AnimatedText>
          </div>

          {/* A doua secțiune de imagini cu parallax - ROW 2 */}
          <div className="article-images-row second-row">
            <ParallaxImage 
              src="/assets/cabinet.avif" 
              alt="Cabinet modern"
              index={0}
            />
            <ParallaxImage 
              src="/assets/patient3.jfif" 
              alt="Rezultat tratament"
              index={1}
            />
          </div>

          {/* Conținut final - animat */}
          <div className="article-text-content">
            <AnimatedH2 delay={0.1}>Recomandări pentru Pacienți</AnimatedH2>
            <AnimatedText delay={0.2}>
              <p>
                Pentru a menține rezultatele obținute în urma tratamentelor stomatologice, este esențial să urmați recomandările 
                medicului dentist și să respectați programul de controale periodice.
              </p>
            </AnimatedText>
            <AnimatedText delay={0.3}>
              <p>
                Igiena orală zilnică corectă, dieta echilibrată și evitarea factorilor de risc (cum ar fi fumatul sau consumul 
                excesiv de alimente acide) sunt elemente cheie în prevenirea problemelor dentare viitoare.
              </p>
            </AnimatedText>

            <AnimatedH2 delay={0.1}>Concluzie</AnimatedH2>
            <AnimatedText delay={0.2}>
              <p>
                Investiția în sănătatea dentară este o investiție în calitatea vieții. Cu tehnologiile actuale și cu un plan 
                de tratament personalizat, fiecare pacient poate obține rezultate optime și un zâmbet sănătos pe termen lung.
              </p>
            </AnimatedText>
            <AnimatedText delay={0.3}>
              <p className="article-conclusion">
                Nu ezitați să luați legătura cu un specialist pentru o evaluare completă și pentru a discuta cele mai bune 
                opțiuni de tratament adaptate nevoilor dumneavoastră specifice.
              </p>
            </AnimatedText>
          </div>

          {/* Buton back - animat */}
          <AnimatedText delay={0.1}>
            <div className="back-to-articles">
              <a href="/articole" className="back-link">
                <span className="arrow">←</span> Înapoi la articole
              </a>
            </div>
          </AnimatedText>

        </div>
      </main>
    </>
  );
}