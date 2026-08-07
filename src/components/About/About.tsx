'use client'
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Image from 'next/image';
import './about.css';
import Footer from '../Footer';
import Navbar from '../Navbar';
import { articles } from '../Articole/articles/data/articles';
import Link from 'next/link';
import HeroCases from '../HeroCases';
import HeroCases1 from '../HeroCases1';
import HeroCases2 from '../HeroCases2';

import FounderSection from '../FounderSection';
import FounderSectionGrid from '../FounderSectionGrid/FounderSectionGrid';
import FounderSectionGrid2 from '../FounderSectionGrid2/FounderSectionGrid2';

// ── ParallaxImage component
const ParallaxImage = ({ src, alt = "", delay = 0 }: { src: string; alt?: string; delay?: number }) => {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} className="overflow-hidden hero-imgs" style={{ width: '100%', height: '100%', position: 'relative' }}>
      <motion.div
        key={mounted ? 'mounted' : 'unmounted'}
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay }}
        style={{
          y,
          width: '100%',
          height: '120%',
          position: 'absolute',
          inset: 0,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={delay < 0.3}
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </motion.div>
    </div>
  );
};

// ── ScaleImage component
const ScaleImage = ({ src, alt = "", className = "" }: { src: string; alt?: string; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3, margin: "0px 0px -100px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ position: 'relative', width: '100%', height: '100%' }}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
    </motion.div>
  );
};

const AnimatedH1 = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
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

const AnimatedH1MultiLine = ({
  lines,
  baseDelay = 0,
  tight = false,
}: {
  lines: string[];
  baseDelay?: number;
  tight?: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className={tight ? "leading-tight" : ""}>
      {lines.map((line, i) => (
        <div
          key={i}
          style={{ overflow: 'hidden', ...(tight ? { margin: 0, padding: 0, lineHeight: '0.9' } : {}) }}
        >
          <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
            <motion.div
              className="gradient-text"
              style={{ display: 'inline-block' }}
              initial={{ y: '100%' }}
              animate={isInView ? { y: 0 } : { y: '100%' }}
              transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay: baseDelay + i * 0.18 }}
            >
              {line}
            </motion.div>
          </h1>
        </div>
      ))}
    </div>
  );
};

// Updated reviews data with images, dates, and full names
const reviewsData = [
  { 
    name: "Bogdan Bogdan", 
    date: "4 Mai 2026",
    text: "Ma numesc Sot Bogdan Beniamin chiar azi am fost la clinica pentru a face un film la dinti si pentru a verifica daca totul este in regula. Echipa m-a impresionat profesionalism, curatenie si rabdare. Cu siguranta voi reveni si recomand!" 
  },
  { 
    name: "Eveline Moroz", 
    date: "1 Mai 2026",
    text: "Mi-aș fi dorit să descopăr această clinică acum 15 ani, aș fi evitat multe situații complicate și neplăcute. O recomand din toată inima pentru seriozitate și rezultate excelente." 
  },
  { 
    name: "Maria Dobos", 
    date: "8 Martie 2026",
    text: "Nu las recenzii des, nici bune nici rele, însă de data aceasta simt că trebuie să o fac pentru că am avut parte de o experiență care mi-a depășit așteptările. Dr. Marinescu este un profesionist desăvârșit, iar echipa m-a facut sa ma simt ca acasa." 
  },
  { 
    name: "Dacian Dan", 
    date: "30 Ianuarie 2026",
    text: "Am ales Dental Concept by Dr. Mihail pentru o reabilitare dentară completă extrem de complexă, de la implanturi până la fatete. Totul a decurs perfect, iar acum am incredere sa zambeesc. Multumesc!" 
  },
  { 
    name: "Nicolae Vlad-Manea", 
    date: "12 Aprilie 2026",
    text: "Very professional team, very good dentists, very clean and up to date technology for dentistry. Sunt foarte multumit de tratamentul pe care l-am primit de fiecare data." 
  },
  { 
    name: "Cristian Ghituica", 
    date: "5 Aprilie 2026",
    text: "Recomand cu toata caldura acest cabinet al domnului Dr. Marinescu si profesionistii de aici care lucreaza excelent!" 
  },
  { 
    name: "Alexandru Barbu", 
    date: "28 Martie 2026",
    text: "Am fost foarte mulțumit de serviciile primite. Recomand cu încredere!" 
  },
  { 
    name: "Melinda Maria", 
    date: "20 Martie 2026",
    text: "Sunt foarte multumita de serviciile oferite de domnul dr. Marinescu și echipa sa! Atmosfera din cabinet este plăcută, totul este curat și modern, iar profesionalismul se simte de la prima consultație." 
  },
  { 
    name: "Cristina Luciana Brasoveanu", 
    date: "15 Martie 2026",
    text: "Cel mai bun doctor stomatolog. Recomand cu incredere!" 
  },
  { 
    name: "Lavinia Ricu", 
    date: "10 Februarie 2026",
    text: "Profesionalism si servicii de calitate. Servicii stomatologice oferite de un personal foarte amabil si cu experienta. Domnul doctor este un medic foarte amabil si prietenos cu cei mici." 
  },
  { 
    name: "Adnana Cucoranu", 
    date: "2 Februarie 2026",
    text: "Domnul doctor este foarte empatic și înțelegător, explică pe înțelesul tuturor. Doamna asistentă este o persoană foarte simpatică și îți transmite o energie bună. Sunt cei mai buni!" 
  },
  { 
    name: "Eva Irina", 
    date: "24 Ianuarie 2026",
    text: "Foarte bun și oameni care te fac sa vrei să revii." 
  },
  { 
    name: "Anda Stefania", 
    date: "18 Ianuarie 2026",
    text: "Domnul doctor și doamna asistentă sunt foarte profesioniști. Este un cabinet cu prețuri pentru toate buzunarele și lucrează foarte bine." 
  },
  { 
    name: "Monica Aioanei", 
    date: "10 Ianuarie 2026",
    text: "Seriozitate, profesionalism, calitate, personalul comunicativ, cu experiență in domeniu si foarte amabil, recomand cu încredere." 
  }
];

const cazuri = [
  { name: "Restaurare dentară completă", tags: "coroane E-max + fațete ceramice", year: "2025", image: "/assets/salon.webp" },
  { name: "Implant cu încărcare imediată", tags: "implant premium cu încărcare imediată + coroană provizorie", year: "2025", image: "/assets/patient3.webp" },
  { name: "Albire profesională ZOOM!", tags: "albire cu laser + kit de menținere", year: "2025", image: "/assets/happy-patient.webp" },
  { name: "Tratament de canal microscopic", tags: "endodonție microscopică + reconstrucție", year: "2024", image: "/assets/salon2.webp" },
  { name: "Fațete dentare premium E-max", tags: "6 fațete pentru zâmbet hollywoodian", year: "2025", image: "/assets/salon2.webp" },
  { name: "Detartraj + Air Flow complet", tags: "igienizare profesională completă", year: "2024", image: "/assets/salon2.webp" },
  { name: "Tratament parodontoză cu laser", tags: "terapie parodontală Waterlase", year: "2025", image: "/assets/happy-patient2.webp" },
  { name: "Reabilitare orală totală All-on-6", tags: "implanturi + proteze zirconiu", year: "2025", image: "/assets/happy-patient2.webp" },
];

// Helper function to get initials for avatar
const getInitials = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// Review Card Component with Avatar and Google Icon
const ReviewCard = ({ name, date, text }: { name: string; date: string; text: string }) => {
  const initials = getInitials(name);
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = text.length > 160;
  const displayText = isExpanded ? text : (shouldTruncate ? text.substring(0, 160) + '...' : text);

  return (
    <div className="review">
      <div className="review-top-row">
        <div className="user-avatar-area">
          <div className="avatar">{initials}</div>
          <div className="user-info">
            <span className="user-name">{name}</span>
            <span className="review-date">{date}</span>
          </div>
        </div>
        <div className="google-badge">
          <svg className="google-icon-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            <path fill="#FBBC05" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#34A853" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#4285F4" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          </svg>
          <div className="rating-stars">★★★★★</div>
        </div>
      </div>
      <p className="review-text">{displayText}</p>
      {shouldTruncate && (
        <button className="read-more-btn" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? 'Citește mai puțin' : 'Citește mai mult'} →
        </button>
      )}
      <div className="review-footer">
        <span>Google Review</span>
      </div>
    </div>
  );
};

const About = () => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const heroNewsRef = useRef<HTMLDivElement>(null);
  const ctaFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShouldAnimate(true);
  }, []);

  useEffect(() => {
    const reviews = reviewsRef.current;
    const heroNews = heroNewsRef.current;
    const ctaFinal = ctaFinalRef.current;
    if (reviews && heroNews && ctaFinal) {
      const heights = [reviews.scrollHeight, heroNews.scrollHeight, ctaFinal.scrollHeight];
      const maxHeight = Math.max(...heights);
      reviews.style.height = maxHeight + 'px';
      heroNews.style.height = maxHeight + 'px';
      ctaFinal.style.height = maxHeight + 'px';
    }
  }, []);

  return (
    <div className="About">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-copy">
            <div className="hero-tight-title">
              <div className="title-row">
                <h1 style={{ overflow: 'hidden' }}>
                  <motion.span
                    className="h1 gradient-text h1-hero"
                    style={{ display: 'inline-block' }}
                    initial={{ y: '100%' }}
                    animate={shouldAnimate ? { y: 0 } : { y: '100%' }}
                    transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.1 }}
                  >
                    Sănătatea
                  </motion.span>
                </h1>
              </div>
              <div className="title-row second">
                <h1 style={{ overflow: 'hidden' }}>
                  <motion.span
                    className="h1 gradient-text h1-hero"
                    style={{ display: 'inline-block' }}
                    initial={{ y: '100%' }}
                    animate={shouldAnimate ? { y: 0 } : { y: '100%' }}
                    transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.25 }}
                  >
                    zâmbetului tău
                  </motion.span>
                </h1>
              </div>
            </div>
            <motion.h3
              id="secondary-h3"
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.5 }}
            >
              Servicii stomatologice premium, îngrijire și profesionalism<br />
              pentru zâmbetul tău perfect
            </motion.h3>
          </div>
        </div>

        <div className="hero-studies">
          <div className="study-1">
            <div className="study-img">
              <ParallaxImage src="/assets/salon2.jfif" alt="Clinică modernă" delay={0.1} />
            </div>
          </div>
          <div className="study-shots">
            <div className="study-shot">
              <ParallaxImage src="/assets/services4.webp" alt="Tratamente" delay={0.25} />
            </div>
            <div className="study-shot">
              <ParallaxImage src="/assets/happy-patient2.jpg" alt="Pacient fericit" delay={0.4} />
            </div>
          </div>
          <div className="study-2">
            <div className="study-img">
              <ParallaxImage src="/assets/salon1.jfif" alt="Interior clinică" delay={0.55} />
            </div>
          </div>
          <div className="study-3">
            <div className="study-img">
              <ParallaxImage src="/assets/patient3.jfif" alt="Zâmbet transformat" delay={0.7} />
            </div>
          </div>
        </div>
      </section>

      {/* DE CE NOI SECTION */}
      <section className="hero-choose-us">
        <div className="choose-us-grid">
          {[
            {
              title: "Tehnologie Digitală",
              desc: "Utilizăm cele mai moderne echipamente: scanere intraorale 3D, radiologie digitală și computer tomograf pentru diagnostice precise și tratamente eficiente.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="g1" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Calitate Documentată",
              desc: "Fiecare tratament este realizat cu materiale certificate, protocoale verificate și urmărire clinică riguroasă pe termen lung.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="url(#g2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 6V12L16 14" stroke="url(#g2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="g2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Echipă de Specialiști",
              desc: "Medici cu peste 15 ani de experiență în implantologie, endodonție, chirurgie oro-maxilo-facială și estetică dentară, formați în clinici de top din Europa.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8.5 11C10.7091 11 12.5 9.20914 12.5 7C12.5 4.79086 10.7091 3 8.5 3C6.29086 3 4.5 4.79086 4.5 7C4.5 9.20914 6.29086 11 8.5 11Z" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20 8V14M23 11H17" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round"/>
                  <defs><linearGradient id="g3" x1="1" y1="3" x2="23" y2="21" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Suport de Urgență",
              desc: "Suntem alături de tine 24/7 în caz de urgențe stomatologice. Oferim asistență rapidă și eficientă pentru orice problemă dentară neașteptată.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V19.92C22.001 20.48 21.737 21.01 21.284 21.35C20.831 21.69 20.24 21.8 19.69 21.64C16.56 20.67 13.67 19.01 11.26 16.79C9.02 14.76 7.27 12.27 6.2 9.51C5.99 8.96 6.1 8.34 6.45 7.89C6.8 7.44 7.34 7.17 7.91 7.17H10.91C11.7 7.17 12.38 7.72 12.52 8.5C12.66 9.25 12.89 9.98 13.22 10.67C13.42 11.09 13.32 11.58 12.99 11.9L11.64 13.25C13.57 16.11 16.04 18.46 18.89 19.76L20.24 18.41C20.56 18.08 21.05 17.98 21.47 18.18C22.16 18.51 22.89 18.74 23.64 18.88C24.43 19.02 25 19.71 25 20.51" stroke="url(#g4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="g4" x1="2" y1="2" x2="23" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
          ].map(({ title, desc, icon }) => (
            <div key={title} className="choose-us-card">
              <div className="card-content">
                <div className="card-icon">{icon}</div>
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTOR SECTION */}
      {/* < FounderSection /> */}

      <section className="founder-section">
        <div className="founder-container">

          <div className="founder-image-col">
            <div className="founder-image-wrapper">
              <Image src="/assets/happy-patient2.webp" alt="Pacient fericit — Deental" fill sizes="(max-width: 768px) 100vw, 50vw" priority style={{ objectFit: 'cover' }} />
            </div>
          </div>

          <div className="founder-content-col">

            <div className="founder-title-wrapper">
              <div className="founder-title-line1">
                <AnimatedH1 delay={0.2}>
                  <span className="founder-name">Tehnologie premium</span>
                </AnimatedH1>
              </div>
            </div>
            <div className="founder-quote">
              <p>"Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."</p>
            </div>
            <div className="founder-description">
              <p>Dr. Marinescu este membru al Academiei Europene de Estetică Dentară și a tratat peste 5.000 de pacienți, specializându-se în cazuri complexe de reabilitare orală.</p>
            </div>

          </div>

          <div className="founder-stats">
            <div className="founder-stat-item">
              <span className="founder-stat-value">
                5000+
                <span className="stat-value-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" className="stat-value-icon">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="url(#stat-grad4)" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="9" cy="7" r="4" stroke="url(#stat-grad4)" strokeWidth="2"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#stat-grad4)" strokeWidth="2" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="stat-grad4" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </span>
              <span className="founder-stat-label">Pacienți Fericiți</span>
            </div>
            <div className="founder-stat-divider" />
            <div className="founder-stat-item">
              <span className="founder-stat-value">
                8
                <span className="stat-value-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" className="stat-value-icon">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#stat-grad5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="url(#stat-grad5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <defs>
                      <linearGradient id="stat-grad5" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </span>
              <span className="founder-stat-label">Specialități medicale</span>
            </div>
            <div className="founder-stat-divider" />
            <div className="founder-stat-item">
              <span className="founder-stat-value">
                4.8
                <span className="gradient-star">★</span>
              </span>
              <span className="founder-stat-label">din 111+ recenzii Google</span>
            </div>
          </div>

        </div>
      </section>

      {/* HERO CASES */}
      <HeroCases1 cazuri={cazuri} />

      {/* <HeroCases2 /> */}

      {/* REVIEWS SECTION - Enhanced with Avatars and Google Icons */}
      <section className="reviews" ref={reviewsRef}>
        
        <div className="reviews-header">
          <AnimatedH1MultiLine lines={["Ce spun", "pacienții noștri"]} baseDelay={0.02} tight={true} />
        </div>

        <div className="marquee-wrapper">
          <div className="marquee-content">
            {[...reviewsData, ...reviewsData].map((review, idx) => (
              <ReviewCard key={`${review.name}-${idx}`} {...review} />
            ))}
          </div>
        </div>

        <div className="google-score-badge">
          <div className="score-chip">
            <span className="star-rating-big">★★★★★</span>
            <span className="score-value">4.8 din 5</span>
            <span className="score-count">pe baza a 111+ recenzii</span>
          </div>
        </div>
      </section>

      {/* HERO NEWS SECTION */}
      <section className="hero-news mask-gradient-wave"  ref={heroNewsRef}>
  <div className="bg-mask-layer" />
  <div className="blend-top" />
  <div className="blend-bottom" />

        <div className="hero-news-inner-header">
          <h2 className="hero-news-inner-header-title">
            Articole &amp; <em>Noutăți</em>
          </h2>
          <Link href="/articole" className="hero-news-view-all">
            Toate articolele
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
        <div className="hero-news-row">
          {articles.slice(0, 4).map((article) => (
            <Link href={`/articole/${article.slug || ''}`} className="news-item" key={article.id}>
              <ScaleImage src={article.image} alt={article.title} className="news-img" />
              <div className="news-date">
                <p>
                  <i className="ph-fill ph-circle" />&nbsp;&nbsp;
                  {new Date(article.date).toLocaleDateString("ro-RO", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <div className="news-desc"><p>{article.title}</p></div>
            </Link>
          ))}
        </div>
        <div className="hero-news-row">
          {articles.slice(4, 6).map((article) => (
            <Link href={`/articole/${article.slug || ''}`} className="news-item" key={article.id}>
              <ScaleImage src={article.image} alt={article.title} className="news-img" />
              <div className="news-date">
                <p>
                  <i className="ph-fill ph-circle" />&nbsp;&nbsp;
                  {new Date(article.date).toLocaleDateString("ro-RO", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <div className="news-desc"><p>{article.title}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA FINAL SECTION */}
      <section className="about-cta-final" ref={ctaFinalRef}>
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
            { 
              value: "5 000+", 
              label: "Pacienți tratați", 
              desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră pentru tratamente dentare de calitate superioară.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="stat-value-icon">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="url(#stat-grad)" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="9" cy="7" r="4" stroke="url(#stat-grad)" strokeWidth="2"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#stat-grad)" strokeWidth="2" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="stat-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#852b0d"/>
                      <stop offset="0.5" stopColor="#f0722f"/>
                      <stop offset="1" stopColor="#fb923c"/>
                    </linearGradient>
                  </defs>
                </svg>
              )
            },
            { 
              value: "15+", 
              label: "Ani de experiență", 
              desc: "Echipa noastră are peste 15 ani de experiență în domeniul stomatologiei, oferind servicii profesionale și sigure.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="stat-value-icon">
                  <circle cx="12" cy="12" r="10" stroke="url(#stat-grad2)" strokeWidth="2"/>
                  <path d="M12 6v6l4 2" stroke="url(#stat-grad2)" strokeWidth="2" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="stat-grad2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#852b0d"/>
                      <stop offset="0.5" stopColor="#f0722f"/>
                      <stop offset="1" stopColor="#fb923c"/>
                    </linearGradient>
                  </defs>
                </svg>
              )
            },
            { 
              value: "4.8", 
              label: "din 111+ recenzii Google", 
              desc: "Recenziile pacienților reflectă angajamentul față de excelență și îngrijirea personalizată.",
              extra: <span className="gradient-star">★</span>
            },
          ].map(({ value, label, desc, icon, extra }, i) => (
            <motion.div
              key={label}
              className="about-cta-stat"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
            >
              <span className="about-cta-stat-value">
                {value}
                {icon && <span className="stat-value-icon-wrapper">{icon}</span>}
                {extra && <span className="stat-value-icon-wrapper">{extra}</span>}
              </span>
              <span className="about-cta-stat-label">{label}</span>
              <p className="about-cta-stat-desc">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;