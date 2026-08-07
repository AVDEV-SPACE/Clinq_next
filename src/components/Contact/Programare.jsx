// src/Components/Programare/Programare.jsx
'use client'

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from 'framer-motion';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./contact.css";
import transition from "../../transition";

// Componentă pentru titluri H1 animate pe scroll (UN singur rând)
const AnimatedH1 = ({ children, delay = 0 }) => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
    margin: "-100px 0px -150px 0px"
  });

  return (
    <div ref={ref}>
      <h1 className="page-title">
        <motion.div
          className="h1"
          initial={{ top: "7rem" }}
          animate={isInView ? { top: 0 } : { top: "7rem" }}
          transition={{
            duration: 1.5,
            ease: [0.83, 0, 0.17, 1],
            delay: delay
          }}
        >
          {children}
        </motion.div>
        <div className="h1-revealer"></div>
      </h1>
    </div>
  );
};

// Componentă pentru titluri H3 animate pe scroll
const AnimatedH3 = ({ children, delay = 0, id = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true, 
    amount: 0.5
  });

  return (
    <motion.h3
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{
        duration: 1.2,
        ease: [0.83, 0, 0.17, 1],
        delay: delay
      }}
    >
      {children}
    </motion.h3>
  );
};

const Programare = () => {
  // Încărcăm scriptul Calendly doar o dată (evităm duplicate)
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="section-hero-contact">
        <AnimatedH1 delay={0.1}>
          Programează-te acum
        </AnimatedH1>
        <AnimatedH3 delay={0.8}>
          <span>Programare online simplă · Răspuns în mai puțin de 2 ore</span>
        </AnimatedH3>
      </section>

      {/* CALENDLY WIDGET – CENTRED & RESPONSIVE */}
      <div className="calendly-wrapper">
        <div
          className="calendly-inline-widget"
          data-url="https://calendly.com/avezentan9/30min"
          style={{ minWidth: "320px", height: "800px" }}
        ></div>
      </div>

      {/* MESAJ DE ÎNCREDERE */}
      <div className="contact-subhero">
        <h2>
          La Dental, programarea este simplă și 100% online.<br />
          Fără apeluri, fără așteptare la telefon.
        </h2>
      </div>

      {/* LOCAȚIA CLINICII */}
      <section className="hero-locations">
        <div className="location">
          <div className="location-name">
            <AnimatedH3 delay={0.1}>
              <span>Sediul Principal</span>
            </AnimatedH3>
          </div>

          <div className="location-img">
            <Image
              src="/assets/salon.webp"
              alt="Clinica Dental Baia Mare"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className="location-info">
            <div className="location-address">
              <AnimatedH3 delay={0.3}>
                <span>Maramureș, Baia Mare</span>
              </AnimatedH3>
            </div>
            <div className="location-copy">
              <p>(&nbsp;A&nbsp;) &nbsp;&nbsp; Strada Petru Rareș 20, 430181 Baia Mare</p>
              <p>(&nbsp;P&nbsp;) &nbsp;&nbsp; 0722 345 678</p>
              <p>
                (&nbsp;W&nbsp;) &nbsp;&nbsp; Luni–Vineri: 09:00–21:00 · Sâmbătă: 10:00–16:00
              </p>
              <p>(&nbsp;E&nbsp;) &nbsp;&nbsp; contact@salon.ro</p>
            </div>
          </div>

          <div className="location-icon">
            <a
              href="https://maps.google.com/?q=Strada+Petru+Rare%C8%99+20+Baia+Mare"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="ph ph-arrow-up-right"></i>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Programare;

// export default transition(Programare);