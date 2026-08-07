'use client'

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from 'next/image';
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "./data/services";
import "@/components/Articole/articlepage.css";
import "./servicepage.css";

// Reutilizăm exact același limbaj vizual ca paginile de articol
// (AnimatedText / AnimatedParagraph / AnimatedHeading / ParallaxImage / hero animat)

const AnimatedText = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedParagraph = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="article-paragraph"
    >
      {children}
    </motion.p>
  );
};

const AnimatedHeading = ({ children, level = 2, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Tag = `h${level}`;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ display: 'inline-block' }}
    >
      {React.createElement(Tag, { className: `animated-heading h${level}` }, children)}
    </motion.div>
  );
};

const ParallaxImage = ({ src, alt, speed = -0.10 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <motion.div
      className="article-grid-item"
      ref={ref}
      initial={{ opacity: 0, scale: 0.65 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.65 }}
      transition={{ duration: 0.85, ease: [0.15, 0.56, 0.35, 0.94] }}
    >
      <motion.div className="parallax-image-wrapper" style={{ y }}>
        <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
      </motion.div>
    </motion.div>
  );
};

const AnimatedHeroTitle = ({ title }) => {
  const splitTextIntoLines = (text) => {
    const words = text.split(' ');
    const lines = [];
    let currentLine = [];
    words.forEach((word, index) => {
      currentLine.push(word);
      if (currentLine.length >= 4 || index === words.length - 1) {
        lines.push(currentLine.join(' '));
        currentLine = [];
      }
    });
    return lines;
  };

  const lines = splitTextIntoLines(title);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-title-wrapper">
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="hero-title-line" style={{ overflow: 'hidden', position: 'relative', display: 'block' }}>
          <motion.span
            className="h1 gradient-text"
            initial={{ y: "100%" }}
            animate={isVisible ? { y: 0 } : { y: "100%" }}
            transition={{ duration: 1.2, delay: 0.2 + (lineIndex * 0.15), ease: [0.83, 0, 0.17, 1] }}
            style={{ display: 'inline-block', position: 'relative', zIndex: 1, fontSize: '3.5rem', lineHeight: 1.1 }}
          >
            {line}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

const AnimatedSubtitle = ({ subtitle }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="subtitle-wrapper" style={{ overflow: 'hidden', marginTop: '1rem', position: 'relative', display: 'block', border: '1px solid transparent' }}>
      <motion.div
        className="subtitle-container"
        initial={{ y: "120%" }}
        animate={isVisible ? { y: 0 } : { y: "120%" }}
        transition={{ duration: 1.2, delay: 0.8, ease: [0.83, 0, 0.17, 1] }}
        style={{ position: 'relative', display: 'inline-block', willChange: 'transform', width: '100%' }}
      >
        <p className="subtitle">{subtitle}</p>
      </motion.div>
    </div>
  );
};

const ServiceSection = ({ title, content, delay = 0 }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <AnimatedHeading level={2} delay={delay}>{title}</AnimatedHeading>
    <div style={{ marginTop: '1rem' }}>
      <AnimatedParagraph delay={delay + 0.15}>{content}</AnimatedParagraph>
    </div>
  </div>
);

const AnimatedImageRow = ({ images, className }) => (
  <div className={`article-images-row ${className}`}>
    {images.map((img, index) => (
      <ParallaxImage key={index} src={img.src} alt={img.alt} />
    ))}
  </div>
);

const FaqItem = ({ q, a, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className="service-faq-item"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <h3 className="service-faq-question">{q}</h3>
      <p className="service-faq-answer">{a}</p>
    </motion.div>
  );
};

export default function ServicePageContent({ service }) {
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const firstRowImages = service.images.slice(0, 2);
  const secondRowImages = service.images.slice(2, 4);
  const firstSection = service.sections[0];
  const secondSection = service.sections[1];
  const remainingSections = service.sections.slice(2);

  const relatedServices = (service.relatedServices || [])
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Navbar />

      <div className="article-hero">
        <div className="section-hero">
          {isPageLoaded && (
            <>
              <AnimatedHeroTitle title={service.title} />
              <AnimatedSubtitle subtitle={service.heroSubtitle} />
            </>
          )}
        </div>
      </div>

      <nav className="service-breadcrumb" aria-label="breadcrumb">
        <Link href="/">Acasă</Link> ·{" "}
        <Link href="/Servici">Servicii</Link> ·{" "}
        <span>{service.title}</span>
      </nav>

      <AnimatedImageRow images={firstRowImages} className="first-row" />

      <article className="article-content">
        <div className="article-wrapper">
          <ArticleIntro text={service.intro} />
          <ServiceSection title={firstSection.title} content={firstSection.content} delay={0} />
          <ServiceSection title={secondSection.title} content={secondSection.content} delay={0} />
        </div>
      </article>

      <AnimatedImageRow images={secondRowImages} className="second-row" />

      <article className="article-content">
        <div className="article-wrapper">
          {remainingSections.map((section, index) => (
            <ServiceSection key={index} title={section.title} content={section.content} delay={0} />
          ))}
        </div>
      </article>

      {service.faq && service.faq.length > 0 && (
        <section className="service-faq">
          <h2 className="service-faq-title">Întrebări frecvente</h2>
          {service.faq.map((item, index) => (
            <FaqItem key={index} q={item.q} a={item.a} delay={index * 0.08} />
          ))}
        </section>
      )}

      <div className="service-cta">
        <h2 className="service-cta-title">Programează-te la Deental</h2>
        <p className="service-cta-text">
          Completezi formularul online în mai puțin de 2 minute, iar echipa noastră te contactează
          pentru confirmare. Fără apeluri, fără așteptare la telefon.
        </p>
        <div className="service-cta-buttons">
          <Link href="/Prog-custom" className="service-cta-btn service-cta-btn--primary">
            Programare online
          </Link>
          <a href="tel:0726306288" className="service-cta-btn service-cta-btn--secondary">
            Sună-ne: 0726 306 288
          </a>
        </div>
      </div>

      {relatedServices.length > 0 && (
        <div className="service-related">
          <h3 className="service-related-title">Servicii conexe</h3>
          <div className="service-related-grid">
            {relatedServices.map((rs) => (
              <Link key={rs.slug} href={`/servicii/${rs.slug}`} className="service-related-card">
                {rs.title}
                <span>{rs.subtitle}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="back-to-articles">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0 }}
        >
          <Link href="/Servici" className="back-link">
            <span className="arrow">←</span>
            <span>Înapoi la toate serviciile</span>
          </Link>
        </motion.div>
      </div>

      <Footer />
    </>
  );
}

const ArticleIntro = ({ text }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <AnimatedParagraph delay={0.1}>{text}</AnimatedParagraph>
  </div>
);
