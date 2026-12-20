'use client'
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from 'next/image';
import "./despre.css";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Link from "next/link";
import UsVision from "../UsVision/UsVision";
import HeroBackdrop from "../HeroBackdrop/HeroBackdrop";



const ScaleImage = ({ src, alt = "", className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3, margin: "0px 0px -100px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.85, opacity: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ position: 'relative' }}
    >
      <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
    </motion.div>
  );
};

const AnimatedH1 = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4, margin: "-100px 0px -150px 0px" });
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
        <motion.div
          className="h1 gradient-text"
          style={{ display: 'inline-block' }}
          initial={{ y: '100%' }}
          animate={isInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay }}
        >
          {children}
        </motion.div>
      </h1>
    </div>
  );
};

const AnimatedH1MultiLine = ({ lines, baseDelay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="multi-line-titles">
      {lines.map((line, i) => (
        <div key={i} className="line-wrapper" style={{ overflow: 'hidden', marginTop: i === 0 ? '0' : '-1.8rem' }}>
          <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
            <motion.div
              className="h1 gradient-text"
              style={{ display: 'inline-block' }}
              initial={{ y: '100%' }}
              animate={isInView ? { y: 0 } : { y: '100%' }}
              transition={{ duration: 1.4, ease: [0.83, 0, 0.17, 1], delay: baseDelay + i * 0.12 }}
            >
              {line}
            </motion.div>
          </h1>
        </div>
      ))}
    </div>
  );
};

const AnimatedH3 = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      <motion.h3
        style={{ display: 'inline-block' }}
        initial={{ y: '100%', opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay }}
      >
        {children}
      </motion.h3>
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

const AnimatedTeamMember = ({ member, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      className="team-member"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay }}
    >
      <ScaleImage src={`/assets/${member.img}`} alt={member.name} className="team-img" />
      <div className="team-info">
        <p>{member.name}</p>
        <p>{member.spec}</p>
      </div>
    </motion.div>
  );
};

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DespreRow = ({ index, name, href, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const external = Boolean(href);
  const inner = (
    <>
      <div className="despre-row-l">
        <span className="despre-row-index">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="despre-row-name">{name}</h3>
      </div>
      <div className="despre-row-tile" aria-hidden="true">
        <span>{name.trim().charAt(0)}</span>
      </div>
      <div className="despre-row-dir" aria-hidden="true">
        <ArrowIcon />
      </div>
    </>
  );
  return (
    <motion.li
      ref={ref}
      className="despre-row"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1], delay }}
    >
      {external ? (
        <a className="despre-row-link" href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
      ) : (
        <div className="despre-row-link">{inner}</div>
      )}
    </motion.li>
  );
};

const LISTS = [
  { title: "Premii și recunoaștere", items: ["Excelentă în îngrijire", "Recenzii 4.8★ pacienți", "Echipă specializată", "Tehnologie modernă", "Siguranță maximă"] },
  { title: "Standarde de calitate", items: ["Materiale certificate premium", "Echipamente de top", "Protocoale verificate", "Documentație completă", "Urmărire pe termen lung"] },
  { title: "Prezenți în", items: ["Forbes România", "Ziarul Financiar", "Digi24 – Sănătate", "Unica.ro", "Elle România"] },
  {
    title: "Urmărește-ne",
    items: [
      { name: "Instagram", href: "https://instagram.com" },
      { name: "Facebook", href: "https://facebook.com" },
      { name: "TikTok", href: "https://tiktok.com" },
      { name: "YouTube", href: "https://youtube.com" },
      { name: "WhatsApp", href: "https://wa.me/40726306288" },
    ],
  },
];

const DespreNoi = () => {
  // TODO: Adaugă medicii reali cu titlurile verificate și recunoscute de Ministerul Sănătății (Art. 16 Cod Deontologic CMSR)
  const teamMembers1 = [
    { name: "Dr. Stefanescu", spec: "Medic Stomatolog", img: "dr-stefanescu.jpg" },
    { name: "Maria Popescu", spec: "Manager Clinic", img: "maria-popescu.jpg" },
  ];

  return (
    <div className="about-page">
      <Navbar />

      {/* ── HERO COMPLET CU FUNDAL ÎNCHIS ──
             Conținutul (titlu + citat + descriere + statistica) e cel care
             stătea inițial în FounderSection pe „/". Layout: totul în stânga,
             pe o singură coloană. */}
      <section className="hero-dark-section hero-bd-host">
        <HeroBackdrop src="/assets/hero-salon.jpg" position="center 30%" />
        <div className="hero-content">
          <div className="hero-bottom hero-intro">
            <AnimatedH1 delay={0.2}>Tehnologie premium</AnimatedH1>

            <AnimatedH3 delay={0.4}>
              <span className="h3-hero hero-intro-quote">
                "Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă
                care să le reflecte personalitatea."
              </span>
            </AnimatedH3>

            <div className="hero-intro-stat">
              <span className="hero-intro-stat-value">
                5000+
                <svg viewBox="0 0 24 24" fill="none" className="hero-intro-stat-icon" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="url(#despre-stat-grad)" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="9" cy="7" r="4" stroke="url(#despre-stat-grad)" strokeWidth="2"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#despre-stat-grad)" strokeWidth="2" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="despre-stat-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="hero-intro-stat-label">Pacienți Fericiți</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── TEAM — grilă: card stânga · declarație centru · card dreapta ── */}
      <section className="team-section-wrapper" aria-label="Echipa clinicii">
        <div className="team-grid">
          <div className="team-cell team-cell--left">
            <AnimatedTeamMember member={teamMembers1[0]} delay={0.1} />
          </div>

          <div className="team-cell team-cell--statement">
            <AnimatedText delay={0.2} className="team-sticky-title">
              <p>
                La Dental, ne dedicăm exclusiv excelenței în stomatologie.
                Fiecare tratament este personalizat, realizat cu tehnologii de ultimă generație
                și materiale premium, pentru a-ți oferi nu doar un zâmbet perfect,
                ci și încredere deplină în sănătatea și estetica dentară.
              </p>
            </AnimatedText>
          </div>

          <div className="team-cell team-cell--right">
            <AnimatedTeamMember member={teamMembers1[1]} delay={0.2} />
          </div>
        </div>
      </section>

      <div>
        <UsVision />
      </div>

      {/* ── SECȚIUNE DARK (Zâmbetul tău merită + paragrafe) ── */}
      {/* <section className="vision-dark-section">
        <div className="vision-dark-container">
          <div className="hero-title-grid">
            <div className="title-column title-column--first">
              <AnimatedH1MultiLine lines={["Zâmbetul", "tău merită"]} baseDelay={0.2} />
            </div>
            <div className="title-column title-column--first">
              <AnimatedH1MultiLine lines={["cel mai bun", "tratament"]} baseDelay={0.6} />
            </div>
          </div>

          <div className="visions-cols-dark">
            <div className="visions-col">
              <AnimatedText delay={0.3} className="vision-name tit">
                <p>( a. ) Excelență</p>
              </AnimatedText>
              <AnimatedText delay={0.5} className="vision-desc">
                <p>Folosim doar tehnologii de top mondial: microscop dentar de precizie, laser dentar de ultimă generație, scaner intraoral 3Shape TRIOS, radiologie digitală cu doză redusă de radiații și software de planificare virtuală a tratamentelor.</p>
              </AnimatedText>
              <AnimatedText delay={0.7} className="vision-name tit">
                <p>( b. ) Confort & Siguranță</p>
              </AnimatedText>
              <AnimatedText delay={0.9} className="vision-desc">
                <p>Am creat un mediu cald, steril și relaxant, cu protocoale riguroase de sterilizare, sisteme de filtrare a aerului HEPA și opțiuni de sedare conștientă pentru pacienții anxioși.</p>
              </AnimatedText>
            </div>
            <div className="visions-col">
              <AnimatedText delay={0.5} className="vision-name tit">
                <p>( c. ) Estetică & Funcționalitate</p>
              </AnimatedText>
              <AnimatedText delay={0.7} className="vision-desc">
                <p>Nu doar tratăm dinții – creăm zâmbete armonioase care îmbunătățesc atât aspectul facial, cât și funcția masticatorie. Colaborăm cu cei mai buni tehnicieni dentari din Europa.</p>
              </AnimatedText>
            </div>
          </div>
        </div>
      </section> */}

      {/* ── PREMII, STANDARDE, PRESĂ, SOCIAL — același limbaj vizual ca lista de pe /Servici ── */}
      <section className="despre-lists" aria-label="Recunoaștere și standarde">
        {LISTS.map((list) => (
          <div className="despre-list" key={list.title}>
            <div className="despre-list-header">
              <h2 className="despre-list-title">{list.title}</h2>
              <span className="despre-list-count">( {list.items.length} )</span>
            </div>
            <ul className="despre-list-items">
              {list.items.map((item, i) => {
                const name = typeof item === "string" ? item : item.name;
                const href = typeof item === "string" ? undefined : item.href;
                return <DespreRow key={name} index={i} name={name} href={href} delay={i * 0.06} />;
              })}
            </ul>
          </div>
        ))}
      </section>

      <section className="about-cta-final" >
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
                   <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="url(#stat-grad-d1)" strokeWidth="2" strokeLinecap="round"/>
                   <circle cx="9" cy="7" r="4" stroke="url(#stat-grad-d1)" strokeWidth="2"/>
                   <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#stat-grad-d1)" strokeWidth="2" strokeLinecap="round"/>
                   <defs>
                     <linearGradient id="stat-grad-d1" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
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
                   <circle cx="12" cy="12" r="10" stroke="url(#stat-grad-d2)" strokeWidth="2"/>
                   <path d="M12 6v6l4 2" stroke="url(#stat-grad-d2)" strokeWidth="2" strokeLinecap="round"/>
                   <defs>
                     <linearGradient id="stat-grad-d2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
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
    </div>
  );
};

export default DespreNoi;