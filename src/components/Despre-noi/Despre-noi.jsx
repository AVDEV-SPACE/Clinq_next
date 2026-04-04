'use client'
import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from 'next/image';
import "./despre.css";
import Navbar from "../Navbar";
import Footer from "../Footer";

// Componenta pentru imagini cu efect parallax
const ParallaxImage = ({ src, alt = "", delay = 0 }) => {
  const ref = useRef(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  useEffect(() => { const t = setTimeout(() => setHasLoaded(true), 100); return () => clearTimeout(t); }, []);
  return (
    <div ref={ref} className="overflow-hidden hero-imgs" style={{ width: '100%', height: '100%' }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={hasLoaded ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay }}
        style={{ y, width: '100%', height: '120%', position: 'relative' }}
      >
        <Image src={src} alt={alt} priority fill style={{ objectFit: 'cover', objectPosition: 'center' }} />
      </motion.div>
    </div>
  );
};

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
      <h1 style={{ margin: 0, padding: 0 }}>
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
          <h1 style={{ margin: 0, padding: 0 }}>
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
  const teamMembers1 = [
    { name: "Dr. Alexandra Popescu", spec: "Medic Primar Chirurgie BMF", img: "doctor.jpg" },
    { name: "Dr. Marius Ionescu", spec: "Implantologie & Protetică", img: "patient2.avif" },
    { name: "Dr. Andreea Marin", spec: "Ortodonție & Estetică Dentară", img: "salon.avif" },
    { name: "Dr. Cătălin Dumitrescu", spec: "Endodonție la Microscop", img: "patient.avif" },
    { name: "Dr. Laura Stan", spec: "Stomatologie Pediatrică", img: "doctor2.jfif" },
    { name: "Dr. Radu Popa", spec: "Parodontologie & Laser", img: "happy-patient2.jpg" },
  ];

  const teamMembers2 = [
    { name: "Asist. Elena Vasile", spec: "Coordonator Echipă", img: "salon1.jfif" },
    { name: "Dr. Victor Munteanu", spec: "Anestezie & Sedare", img: "salon1.jfif" },
  ];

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

      <div className="team">
        <div className="team-row">
          {teamMembers1.map((member, i) => (
            <AnimatedTeamMember key={member.name} member={member} delay={0.1 + i * 0.1} />
          ))}
        </div>
        <div className="team-row">
          {teamMembers2.map((member, i) => (
            <AnimatedTeamMember key={member.name} member={member} delay={0.1 + i * 0.1} />
          ))}
          {[...Array(4)].map((_, i) => (
            <div className="team-member" key={`empty-${i}`}></div>
          ))}
        </div>
      </div>

      </section>

      {/* ── SUBHERO TEXT (fundal deschis) ── */}
      <section className="about-subhero">
        <AnimatedText delay={0.3}>
          <h2>
            La Dental, ne dedicăm exclusiv excelenței în stomatologie. 
            Fiecare tratament este personalizat, realizat cu tehnologii de ultimă generație 
            și materiale premium, pentru a-ți oferi nu doar un zâmbet perfect, 
            ci și încredere deplină în sănătatea și estetica dentară.
          </h2>
        </AnimatedText>
      </section>

      {/* ── SECȚIUNE DARK (Zâmbetul tău merită + paragrafe) ── */}
      <section className="vision-dark-section">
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
                <p>Folosim doar tehnologii de top mondial: microscop dentar Zeiss, laser dentar de ultimă generație, scaner intraoral 3Shape TRIOS, radiologie digitală cu doză redusă de radiații și software de planificare virtuală a tratamentelor.</p>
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
      </section>

      {/* ── PREMII, PARTENERI, PRESĂ, SOCIAL ── */}
      <section className="hovers">
        <div className="awards tit">
          <AnimatedText delay={0.1}><p className="h3">Premii și recunoaștere:</p></AnimatedText>
          <AnimatedText delay={0.15}><div className="hr"></div></AnimatedText>
          {["Top 10 Clinici Stomatologice România 2024","Clinică Recomandată Straumann®","Certificat Invisalign Diamond Provider","Membru Societatea Română de Estetică Dentară","Premiul Pacienților 2023–2025"].map((item, i) => (
            <AnimatedHoverItem key={item} delay={0.2 + i * 0.08}>
              <div className="hover-item-name">{item}</div>
              <div className="hovev-item-icon"><i className="ph ph-arrow-right"></i></div>
            </AnimatedHoverItem>
          ))}
        </div>

        <div className="partners tit">
          <AnimatedText delay={0.15}><p className="h3">Parteneri oficiali:</p></AnimatedText>
          <AnimatedText delay={0.2}><div className="hr"></div></AnimatedText>
          {["Straumann® Group","Nobel Biocare™","Align Technology – Invisalign","Zeiss Dental Microscopes","Dentsply Sirona"].map((item, i) => (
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

      <Footer />
    </div>
  );
};

export default DespreNoi;