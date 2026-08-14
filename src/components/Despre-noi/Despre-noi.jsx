'use client'
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import "./despre.css";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Link from "next/link";
import UsVision from "../UsVision/UsVision";

gsap.registerPlugin(ScrollTrigger);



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

const AnimatedHoverItem = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <motion.div
      ref={ref}
      className="hover-item"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

const DespreNoi = () => {
  // TODO: Adaugă medicii reali cu titlurile verificate și recunoscute de Ministerul Sănătății (Art. 16 Cod Deontologic CMSR)
  const teamRef = useRef(null);

  const teamMembers1 = [
    { name: "Dr. Stefanescu", spec: "Medic Stomatolog", img: "doctor.jpg" },
    { name: "Maria Popescu", spec: "Manager Clinic", img: "assistant.jpg" },
  ];

  const teamMembers2 = [];

  useEffect(() => {
    if (!teamRef.current) return;

    const stickyContainer = document.querySelector('.team-sticky-title-container');
    if (!stickyContainer) return;

    // Find third UsVision card and calculate distance
    const findEndPoint = () => {
      const thirdCard = document.getElementById('vision-card-third');
      if (!thirdCard) return null;
      return thirdCard.offsetTop;
    };

    // Wait for DOM to render all elements
    const timer = setTimeout(() => {
      const thirdCardTop = findEndPoint();
      if (!thirdCardTop) return;

      const teamTop = teamRef.current.offsetTop;
      const scrollDistance = thirdCardTop - teamTop;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          stickyContainer,
          { position: 'fixed', top: '50%', transform: 'translateY(-50%)', zIndex: 15 },
          {
            scrollTrigger: {
              trigger: teamRef.current,
              start: 'top top',
              end: `+=${scrollDistance}`,
              pin: true,
              pinSpacing: false,
            },
          }
        );
      });

      return () => ctx.revert();
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="about-page">
      <Navbar />

      {/* ── HERO COMPLET CU FUNDAL ÎNCHIS ȘI IMAGINI ── */}
      <section className="hero-dark-section">
        <div className="hero-content">
          <div className="hero-bottom">
            <AnimatedH1 delay={0.2}>Despre noi</AnimatedH1>
            <AnimatedH3 delay={0.4}>
              <span className="h3-hero">Zâmbete create cu pasiune, precizie și tehnologie de top</span>
            </AnimatedH3>
          </div>
        </div>

      <div ref={teamRef} className="team-section-wrapper">

        {/* STICKY TITLE - PLAIN TEXT IN CENTER */}
        <div className="team-sticky-title-container">
          <AnimatedText delay={0.2} className="team-sticky-title">
            <p>
              La Dental, ne dedicăm exclusiv excelenței în stomatologie.
              Fiecare tratament este personalizat, realizat cu tehnologii de ultimă generație
              și materiale premium, pentru a-ți oferi nu doar un zâmbet perfect,
              ci și încredere deplină în sănătatea și estetica dentară.
            </p>
          </AnimatedText>
        </div>

        {/* TEAM MEMBERS AS FRAME CORNERS */}
        <div className="team-frame">
          {/* TOP-LEFT: First Member */}
          <div className="team-corner team-corner--top-left">
            <AnimatedTeamMember member={teamMembers1[0]} delay={0.1} />
          </div>

          {/* BOTTOM-RIGHT: Second Member */}
          <div className="team-corner team-corner--bottom-right">
            <AnimatedTeamMember member={teamMembers1[1]} delay={0.2} />
          </div>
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

      {/* ── PREMII, PARTENERI, PRESĂ, SOCIAL ── */}
      <section className="hovers">
        <div className="awards tit">
          <AnimatedText delay={0.1}><p className="h3">Premii și recunoaștere:</p></AnimatedText>
          <AnimatedText delay={0.15}><div className="hr"></div></AnimatedText>
          {["Excelentă în îngrijire","Recenzii 4.8★ pacienți","Echipă specializată","Tehnologie modernă","Siguranță maximă"].map((item, i) => (
            <AnimatedHoverItem key={item} delay={0.2 + i * 0.08}>
              <div className="hover-item-name">{item}</div>
              <div className="hovev-item-icon"><i className="ph ph-arrow-right"></i></div>
            </AnimatedHoverItem>
          ))}
        </div>

        <div className="partners tit">
          <AnimatedText delay={0.15}><p className="h3">Standarde de calitate:</p></AnimatedText>
          <AnimatedText delay={0.2}><div className="hr"></div></AnimatedText>
          {["Materiale certificate premium", "Echipamente de top", "Protocoale verificate", "Documentație completă", "Urmărire pe termen lung"].map((item, i) => (
            <AnimatedHoverItem key={item} delay={0.25 + i * 0.08}>
              <div className="hover-item-name">{item}</div>
              <div className="hovev-item-icon"><i className="ph ph-arrow-right"></i></div>
            </AnimatedHoverItem>
          ))}
        </div>

        <div className="press tit">
          <AnimatedText delay={0.2}><p className="h3">Prezenți în:</p></AnimatedText>
          <AnimatedText delay={0.25}><div className="hr"></div></AnimatedText>
          {["Forbes România","Ziarul Financiar","Digi24 – Sănătate","Unica.ro","Elle România"].map((item, i) => (
            <AnimatedHoverItem key={item} delay={0.3 + i * 0.08}>
              <div className="hover-item-name">{item}</div>
              <div className="hovev-item-icon"><i className="ph ph-arrow-right"></i></div>
            </AnimatedHoverItem>
          ))}
        </div>

        <div className="social-media tit">
          <AnimatedText delay={0.25}><p className="h3">Urmărește-ne:</p></AnimatedText>
          <AnimatedText delay={0.3}><div className="hr"></div></AnimatedText>
          {["Instagram","Facebook","TikTok","YouTube","WhatsApp"].map((item, i) => (
            <AnimatedHoverItem key={item} delay={0.35 + i * 0.08}>
              <div className="hover-item-name">{item}</div>
              <div className="hovev-item-icon"><i className="ph ph-arrow-right"></i></div>
            </AnimatedHoverItem>
          ))}
        </div>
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