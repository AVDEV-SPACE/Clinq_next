'use client'
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import './about.css';
import Footer from '../Footer';
import Navbar from '../Navbar';
import { articles } from '../Articole/articles/data/articles';
import Link from 'next/link';

// ── Fix 1: ParallaxImage — animate mereu, nu condiționat de hasLoaded
const ParallaxImage = ({ src, alt = "", delay = 0 }: { src: string; alt?: string; delay?: number }) => {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} className="overflow-hidden hero-imgs" style={{ width: '100%', height: '100%' }}>
      <motion.img
        key={mounted ? 'mounted' : 'unmounted'}
        src={src}
        alt={alt}
        loading="eager"
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay }}
        style={{
          y,
          width: '100%',
          height: '120%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
        }}
      />
    </div>
  );
};

// ── Fix 2: ScaleImage — animate mereu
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
    >
      <img src={src} alt={alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </motion.div>
  );
};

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
          <h1 style={{ margin: 0, padding: 0 }}>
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

const reviewsData = [
  { name: "Maria Popescu",    text: "Cea mai bună clinică stomatologică din Baia Mare! Medicii sunt extrem de profesioniști și atenți." },
  { name: "Ion Moldovan",     text: "Am venit pentru un implant dentar și am plecat cu un zâmbet complet nou! Recomand cu încredere!" },
  { name: "Andreea Rus",      text: "Profesionalism la superlativ! Tratamentul de albire a fost nedureros, iar rezultatul spectaculos." },
  { name: "Elena Stanciu",    text: "Atmosferă relaxantă, personal amabil și rezultate spectaculoase. Cel mai bun raport calitate-preț!" },
  { name: "Cristina Mureșan", text: "Super experiență! Medicul a înțeles exact ce îmi doresc și mi-a salvat dinții." },
  { name: "Diana Popa",       text: "Clinică modernă, curată, echipă minunată. Recomand tuturor serviciile de pedodonție!" },
  { name: "Laura Ionescu",    text: "Cea mai bună detartraj pe care am primit-o vreodată! Atenție la detalii și aparatură modernă!" },
  { name: "Raluca Vasile",    text: "Îmi fac tratamentele aici de 2 ani și nu m-au dezamăgit niciodată. Rezultate impecabile!" },
];

const cazuri = [
  { name: "Restaurare dentară completă",       tags: "coroane E-max + fațete ceramice",            year: "2025", image: "/assets/salon.avif" },
  { name: "Implant cu încărcare imediată",      tags: "implant Nobel Biocare + coroană provizorie", year: "2025", image: "/assets/patient3.jfif" },
  { name: "Albire profesională ZOOM!",          tags: "albire cu laser + kit de menținere acasă",   year: "2025", image: "/assets/happy-patient.webp" },
  { name: "Tratament de canal microscopic",     tags: "endodonție microscopică + reconstrucție",    year: "2024", image: "/assets/salon1.jfif" },
  { name: "Fațete dentare premium E-max",       tags: "6 fațete pentru zâmbet hollywoodian",        year: "2025", image: "/assets/salon2.jfif" },
  { name: "Detartraj + Air Flow complet",       tags: "igienizare profesională completă",           year: "2024", image: "/assets/salon3.jpg" },
  { name: "Tratament parodontoză cu laser",     tags: "terapie parodontală Waterlase",              year: "2025", image: "/assets/doctor.jpg" },
  { name: "Reabilitare orală totală All-on-6",  tags: "implanturi + proteze zirconiu",              year: "2025", image: "/assets/happy-patient2.jpg" },
];

const About = () => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const heroNewsRef = useRef<HTMLDivElement>(null);
  const ctaFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ── Fix 3: animează imediat, fără delay artificial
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

      {/* ══ 1. HERO ══ */}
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

        {/* ── HERO IMAGES ── */}
        <div className="hero-studies">
          <div className="study-1">
            <div className="study-img">
              <ParallaxImage src="/assets/salon2.jfif" alt="Clinică modernă" delay={0.1} />
            </div>
          </div>
          <div className="study-shots">
            <div className="study-shot">
              <ParallaxImage src="/assets/services4.png" alt="Tratamente" delay={0.25} />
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

      {/* ══ 2. DE CE NOI ══ */}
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
              title: "Garanție Extinsă",
              desc: "Oferim garanție de până la 10 ani pentru lucrările protetice și implanturi, folosind materiale certificate de la cei mai renumiți producători din lume.",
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

      {/* ══ 3. DOCTOR ══ */}
      <section className="founder-section">
        <div className="founder-container">
          <div className="founder-image-col">
            <div className="founder-image-wrapper">
              <img src="/assets/doctor.jpg" alt="Dr. Andrei Vasilescu" />
            </div>
          </div>
          <div className="founder-content-col">
            <div className="founder-title-wrapper">
              <div className="founder-title-line1">
                <AnimatedH1 delay={0.2}>
                  <span style={{ fontSize: '4rem', display: 'inline-block' }}>Dr. Andrei Vasilescu:</span>
                </AnimatedH1>
              </div>
            </div>
            <div className="founder-quote">
              <p>"Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."</p>
            </div>
            <div className="founder-description">
              <p>Dr. Vasilescu este membru al Academiei Europene de Estetică Dentară și a tratat peste 5.000 de pacienți, specializându-se în cazuri complexe de reabilitare orală.</p>
            </div>
            <div className="founder-stats">
              <div className="founder-stat-item">
                <span className="founder-stat-value">5000+</span>
                <span className="founder-stat-label">Pacienți Fericiți</span>
              </div>
              <div className="founder-stat-divider" />
              <div className="founder-stat-item">
                <span className="founder-stat-value">25+</span>
                <span className="founder-stat-label">Premii Internaționale</span>
              </div>
              <div className="founder-stat-divider" />
              <div className="founder-stat-item">
                <span className="founder-stat-value">99%</span>
                <span className="founder-stat-label">Rată de Succes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. HERO CASES ══ */}
      <section className="hero-cases">
        <div className="cases-header">
          <AnimatedH1MultiLine lines={["Transformări", "înainte/după"]} baseDelay={0.02} tight={true} />
          <div className="cases-meta">
            <span className="cases-meta-count">{cazuri.length}</span>
            <span className="cases-meta-label">cazuri realizate</span>
          </div>
        </div>
        <div className="cases-container">
          {cazuri.map((caz, i) => (
            <div className="case" key={i}>
              <div className="case-name"><p>{caz.name}</p></div>
              <div className="case-tags"><p>{caz.tags}</p></div>
              <div className="case-date"><p>{caz.year}</p></div>
              <div className="case-image">
                <img src={caz.image} alt={caz.name} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
        <div className="cases-footer">
          <span className="cases-footer-note">Toate cazurile sunt reale, cu acordul scris al pacienților</span>
          <Link href="/Servici" className="cases-footer-cta">
            <p>Descoperă serviciile</p>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* ══ 5. REVIEWS ══ */}
      <section className="reviews" ref={reviewsRef}>
        <div className="reviews-header">
          <AnimatedH1MultiLine lines={["Ce spun", "pacienții noștri"]} baseDelay={0.02} tight={true} />
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-content">
            {[...reviewsData, ...reviewsData].map((r, i) => (
              <div className="review" key={`${r.name}-${i}`}>
                <div className="review-stars">★★★★★</div>
                <p className="review-text">{r.text}</p>
                <p id="review-author"><span>{r.name}</span></p>
                <p id="review-username">Google Review</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. HERO NEWS ══ */}
      <section className="hero-news" ref={heroNewsRef}>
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

      {/* ══ 7. CTA FINAL ══ */}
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
              Consultație gratuită · Disponibil online 24/7<br />Răspuns în mai puțin de 2 ore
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
            { value: "5 000+", label: "Pacienți tratați", desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră pentru tratamente dentare de calitate superioară." },
            { value: "15+",    label: "Ani de experiență", desc: "Echipa noastră are peste 15 ani de experiență în domeniul stomatologiei, oferind servicii profesionale și sigure." },
            { value: "99%",    label: "Rată de satisfacție", desc: "Rata noastră de satisfacție de 99% reflectă angajamentul față de excelență și îngrijirea personalizată a pacienților." },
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

      <Footer />
    </div>
  );
};

export default About;