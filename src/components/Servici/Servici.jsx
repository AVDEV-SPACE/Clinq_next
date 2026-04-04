// src/Components/Servici/Servicii.jsx
'use client'

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./Servici.css";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Link from "next/link";

const RevealLine = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className="hero-title-wrap">
      <motion.span className="hero-title"
        initial={{ y: "110%" }}
        animate={isInView ? { y: 0 } : { y: "110%" }}
        transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay }}
        style={{ display: "block" }}>
        {children}
      </motion.span>
    </div>
  );
};



const ProjectItem = ({ to, imgSrc, title, subtitle, index, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const content = (
    <div className="project-link">
      {/* STÂNGA: index + titlu */}
      <div className="project-l">
        <span className="project-index">0{index + 1}</span>
        <div className="project-name"><h2>{title}</h2></div>
      </div>

      {/* DREAPTA: subtitle + an + imagine vizibilă default */}
      <div className="project-center">
        <div className="project-date">
          <p className="project-subtitle">{subtitle}</p>
          <p className="project-year">/2025</p>
        </div>
        <div className="project-link-img">
          <img src={imgSrc} alt={title} />
        </div>
      </div>

      {/* Arrow */}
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
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1], delay }}>
      {to ? <Link href={to}>{content}</Link> : content}
    </motion.div>
  );
};

const Servicii = () => {
  const services = [
    { to: "/servicii/estetica-dentara",  imgSrc: "/assets/cabinet.avif",       title: "Estetică Dentară",  subtitle: "fațete · albire · contur gingival" },
    { to: "/servicii/implantologie",     imgSrc: "/assets/salon.avif",          title: "Implantologie",     subtitle: "implanturi · sinüs lift · augmentare" },
    { to: "/servicii/parodontologie",    imgSrc: "/assets/patient3.jfif",       title: "Parodontologie",    subtitle: "detartraj · chiuretaj · tratament gingivită" },
    { to: "/servicii/endodontie",        imgSrc: "/assets/child-patient.webp",  title: "Endodonție",        subtitle: "tratamente de canal · microchirurgie" },
    { to: "/servicii/chirurgie-orala",   imgSrc: "/assets/patient2.avif",       title: "Chirurgie Orală",   subtitle: "extracții · chiuretaj alveolar · apicectomie" },
    { to: "/servicii/ortodontie",        imgSrc: "/assets/patient.avif",        title: "Ortodonție",        subtitle: "aparate dentare · alignere invizibile" },
    { to: "/servicii/odontopediatrie",   imgSrc: "/assets/x-ray.avif",          title: "Odontopediatrie",   subtitle: "stomatologie pediatrică · sigilări" },
    { to: "/servicii/protetica-dentara", imgSrc: "/assets/services.png",        title: "Protezare",         subtitle: "coroane · punți · proteze totale" },
  ];

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <section className="Home">
          <Navbar />

          {/* ── 1. HERO — DESCHIS ── */}
          <section className="hero-services">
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
                  Îngrijire dentară completă, de la estetică și implantologie
                  până la tratamente pediatrice — cu tehnologie de ultimă generație.
                </p>
              </motion.div>
            </div>
          </section>

          {/* ── 2. STATS — ÎNCHIS ── */}
          <div className="stats-row">
            <div className="choose-us-grid">
              {[
                {
                  value: "15+",
                  label: "Ani de experiență",
                  desc: "Echipa noastră are peste 15 ani de experiență în domeniul stomatologiei, oferind servicii profesionale și sigure."
                },
                {
                  value: "8",
                  label: "Specialități medicale",
                  desc: "Acoperim 8 specialități medicale pentru a oferi tratamente complete și personalizate fiecărui pacient."
                },
                {
                  value: "4200+",
                  label: "Pacienți tratați",
                  desc: "Număr impresionant de pacienți mulțumiți care au ales clinica noastră pentru tratamente dentare de calitate superioară."
                },
                {
                  value: "24/7",
                  label: "Urgențe disponibile",
                  desc: "Suntem alături de tine 24/7 în caz de urgențe stomatologice, oferind asistență rapidă și eficientă."
                },
              ].map(({ value, label, desc }, i) => (
                <motion.div
                  key={label}
                  className="choose-us-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
                >
                  <div className="card-content">
                    <h3 className="card-title">{label}</h3>
                    <div className="card-icon">
                      <span className="stat-number">{value}</span>
                    </div>
                    <p className="card-description">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── 3. LISTA SERVICII — DESCHIS ── */}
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

          {/* ── 4. ABOUT — ÎNCHIS ── */}
          <section className="about">
            <div className="about-container">
              <div className="about-col">
                <div className="about-eyebrow">Despre serviciile noastre</div>
                <h3 className="about-col-title">
                  Zâmbetul tău,<br />
                  <em>prioritatea noastră</em>
                </h3>
                <p className="abt">
                  Clinica noastră oferă servicii stomatologice complete de înaltă performanță,
                  de la estetică dentară și implantologie până la parodontologie și protezare.
                  Utilizăm exclusiv materiale și tehnologii de ultimă generație — ceramică premium,
                  implanturi elvețiene, sisteme de albire profesională și echipamente digitale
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
        <Footer />
      </motion.div>
    </>
  );
};

export default Servicii;