// src/Components/Servici/Servicii.jsx
'use client'

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import "./Servici.css";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Link from "next/link";
import HeroBackdrop from "../HeroBackdrop/HeroBackdrop";

/* Imaginea de fundal a hero-ului. Schimb-o de aici — e singurul loc unde apare. */
const HERO_IMAGE = "/assets/happy-patient2.jpg";

const RevealLine = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className="hero-title-wrap">
      <h1 className="hero-title page-title"
        style={{ display: "block", margin: 0, padding: 0 }}>
        <motion.span
          initial={{ y: "110%" }}
          animate={isInView ? { y: 0 } : { y: "110%" }}
          transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay }}>
          {children}
        </motion.span>
      </h1>
    </div>
  );
};

const ProjectItem = ({ to, imgSrc, title, subtitle, index, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const content = (
    <div className="project-link">
      <div className="project-l">
        <span className="project-index">0{index + 1}</span>
        <div className="project-name"><h2>{title}</h2></div>
      </div>

      <div className="project-center">
        <div className="project-date">
          <p className="project-subtitle">{subtitle}</p>
          <p className="project-year">/2025</p>
        </div>
        <div className="project-link-img">
          <Image src={imgSrc} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
        </div>
      </div>

      <div className="project-dir">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );

  return (
    <motion.div className="project-item" ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1], delay }}>
      {to ? <Link href={to}>{content}</Link> : content}
    </motion.div>
  );
};

const ChooseUsCard = ({ value, label, desc, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3, once: true }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div 
      ref={cardRef}
      className={`choose-us-card ${isVisible ? 'animate-reveal' : ''}`}
      style={{ 
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.7s ease-out ${index * 0.1}s, transform 0.7s ease-out ${index * 0.1}s`
      }}
    >
      <div className="card-content">
        <h3 className="card-title">{label}</h3>
        <div className="card-icon">
          <span className="stat-number">{value}</span>
        </div>
        <p className="card-description">{desc}</p>
      </div>
    </div>
  );
};

const Servicii = () => {
  // LINK-URI CORECTE - points to /servicii/... routes
  const services = [
    { to: "/servicii/obturatii",            imgSrc: "/assets/cabinet.avif",       title: "Obturații",            subtitle: "tratamente de carie · reconstrucție dentară" },
    { to: "/servicii/estetica-dentara",     imgSrc: "/assets/salon.avif",          title: "Estetică Dentară",     subtitle: "fațete · albire · contur gingival" },
    { to: "/servicii/profilaxie",           imgSrc: "/assets/patient3.jfif",       title: "Profilaxie",           subtitle: "detartraj · air flow · prevenție" },
    { to: "/servicii/endodontie",           imgSrc: "/assets/child-patient.webp",  title: "Endodonție",           subtitle: "tratamente de canal · microchirurgie" },
    { to: "/servicii/chirurgie",            imgSrc: "/assets/patient2.avif",       title: "Chirurgie Dentară",    subtitle: "extracții · rezecție apicală" },
    { to: "/servicii/tratamente-protetice", imgSrc: "/assets/services.png",        title: "Tratamente Protetice", subtitle: "coroane · punți · proteze" },
    { to: "/servicii/ortodontie",           imgSrc: "/assets/patient.avif",        title: "Ortodonție",           subtitle: "aparate dentare · alignere invizibile" },
  ];

  const chooseUsData = [
    {
      value: "15+",
      label: "Ani de experiență",
      desc: "Echipa noastră are peste 15 ani de experiență în domeniul stomatologiei, oferind servicii profesionale și sigure."
    },
    {
      value: "7",
      label: "Specialități medicale",
      desc: "Acoperim 7 specialități medicale pentru a oferi tratamente complete și personalizate fiecărui pacient."
    },
    {
      value: "5000+",
      label: "Pacienți tratați",
      desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră pentru tratamente dentare de calitate superioară."
    },
    {
      value: "24/7",
      label: "Urgențe disponibile",
      desc: "Suntem alături de tine 24/7 în caz de urgențe stomatologice, oferind asistență rapidă și eficientă."
    },
  ];

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <section className="Home">
          <Navbar />

          <section className="hero-services">
            {/* Același fundal ca hero-ul de pe „/": imagine full-bleed,
                stinsă spre bottom, cu blur progresiv. */}
            <HeroBackdrop src={HERO_IMAGE} position="center 40%" />

            <div className="hero-services-inner">
              <motion.div className="hero-label"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}>
                Clinică Stomatologică Premium
              </motion.div>

              <RevealLine delay={0.3}>Serviciile</RevealLine>
              <RevealLine delay={0.45}>
                <span className="two" style={{ fontStyle: "italic" }}>noastre</span>
              </RevealLine>

              <motion.div className="hero-title-sub"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}>
                <p className="hero-description">
                  Îngrijire dentară completă, de la obturații și estetică
                  până la protezare și chirurgie — cu tehnologie de ultimă generație.
                </p>
              </motion.div>
            </div>
          </section>

          <div className="stats-row">
            <div className="choose-us-grid choose-us-grid--three">
              {/* Aceeași logică ca secțiunea why-us de pe „/": rămân 3 carduri.
                  Al 4-lea („24/7 Urgențe disponibile") e păstrat în
                  `chooseUsData`, dar nu e randat — scoate `.slice(0, 3)`
                  ca să revină. */}
              {chooseUsData.slice(0, 3).map((item, i) => (
                <ChooseUsCard 
                  key={item.label} 
                  {...item} 
                  index={i} 
                />
              ))}
            </div>
          </div>

          <div className="projects-nav">
            <div className="projects-nav-header">
              <span className="projects-nav-header-title">Toate serviciile</span>
              <span className="projects-nav-header-count">( {services.length} servicii )</span>
            </div>
            <div className="projects-nav-container">
              {services.map((service, index) => (
                <ProjectItem key={index} index={index} to={service.to}
                  imgSrc={service.imgSrc} title={service.title}
                  subtitle={service.subtitle} delay={index * 0.06} />
              ))}
            </div>
          </div>

          <section className="about mask-gradient-wave">
            <div className="bg-mask-layer" />
            <div className="blend-top" />
            <div className="blend-bottom" />

            <div className="about-container">
              <div className="about-col">
                <div className="about-eyebrow">Despre serviciile noastre</div>
                <h3 className="about-col-title">
                  Grijile tale,<br />
                  <em>prioritatea noastră</em>
                </h3>
                <p className="abt">
                  Clinica noastră oferă servicii stomatologice complete de înaltă performanță,
                  de la obturații și estetică dentară până la endodonție, chirurgie și protezare.
                  Utilizăm exclusiv materiale și tehnologii de ultimă generație — compozit premium,
                  ceramică, implanturi elvețiene, sisteme de albire profesională și echipamente digitale
                  de diagnostic. Echipa noastră de medici specialiști, cu peste 15 ani experiență,
                  asigură tratamente personalizate pentru fiecare pacient.
                </p>
              </div>
              <div className="about-col">
                <p className="socials-label">Contact & Programări</p>
                <div className="socials">
                  <a href="/programare">Programare online</a>
                  <a href="tel:+40123456789">Urgențe 24/7</a>
                  <a href="#locatie">Locație & contact</a>
                </div>
              </div>
            </div>
          </section>

        </section>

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
               { 
                 value: "5 000+", 
                 label: "Pacienți tratați", 
                 desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră pentru tratamente dentare de calitate superioară.",
                 icon: (
                   <svg viewBox="0 0 24 24" fill="none" className="stat-value-icon">
                     <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="url(#stat-grad-s1)" strokeWidth="2" strokeLinecap="round"/>
                     <circle cx="9" cy="7" r="4" stroke="url(#stat-grad-s1)" strokeWidth="2"/>
                     <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#stat-grad-s1)" strokeWidth="2" strokeLinecap="round"/>
                     <defs>
                       <linearGradient id="stat-grad-s1" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                         <stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/>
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
                     <circle cx="12" cy="12" r="10" stroke="url(#stat-grad-s2)" strokeWidth="2"/>
                     <path d="M12 6v6l4 2" stroke="url(#stat-grad-s2)" strokeWidth="2" strokeLinecap="round"/>
                     <defs>
                       <linearGradient id="stat-grad-s2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                         <stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/>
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
      </motion.div>
    </>
  );
};

export default Servicii;