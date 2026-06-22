'use client'

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from 'next/image';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./articole.css";
import { articles } from "./articles/data/articles";
import Link from "next/link";

const useVisibleInViewport = (options = {}) => {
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

    if (element) observer.observe(element);
    return () => { if (element) observer.unobserve(element); };
  }, [hasTriggered]);

  return [ref, isVisible];
};

const ScaleImage = ({ src, alt }) => {
  const [ref, isVisible] = useVisibleInViewport();
  return (
    <div ref={ref} className="news-img-container">
      <motion.div
        className="news-img-wrapper"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={isVisible ? { scale: 1, opacity: 1 } : { scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}
      >
        <Image
          src={src}
          alt={alt}
          className="news-img"
          fill
          style={{ objectFit: 'cover' }}
        />
      </motion.div>
    </div>
  );
};

const AnimatedH1 = ({ children, delay = 0.2 }) => {
  const [ref, isVisible] = useVisibleInViewport();
  return (
    <div ref={ref} style={{ overflow: 'hidden', display: 'inline-block' }}>
      <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
        <motion.div
          className="h1 gradient-text"
          style={{ display: 'inline-block' }}
          initial={{ y: '100%' }}
          animate={isVisible ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay }}
        >
          {children}
        </motion.div>
      </h1>
    </div>
  );
};

const AnimatedH3 = ({ children, delay = 0.4 }) => {
  const [ref, isVisible] = useVisibleInViewport();
  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      <motion.h3
        style={{ display: 'inline-block' }}
        initial={{ y: '100%', opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay }}
      >
        {children}
      </motion.h3>
    </div>
  );
};

const NewsCard = ({ article, index }) => {
  const [ref, isVisible] = useVisibleInViewport();
  const delayBase = index * 0.08;

  return (
    <div ref={ref} className="news-card-wrapper">
      <Link href={`/articole/${article.slug}`} className="news">

        <ScaleImage src={article.image} alt={article.title} />

        <motion.div
          className="news-date"
          initial={{ opacity: 0, y: 8 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: delayBase + 0.12, duration: 0.5, ease: "easeOut" }}
        >
          <p>
            <i className="ph-fill ph-circle" />
            &nbsp;
            {new Date(article.date).toLocaleDateString("ro-RO", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </motion.div>

        <motion.div
          className="news-info"
          initial={{ opacity: 0, y: 8 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: delayBase + 0.22, duration: 0.5, ease: "easeOut" }}
        >
          {article.title}
        </motion.div>

      </Link>
    </div>
  );
};

const Articole = () => {
  return (
    <>
      <Navbar />

      <div className="news-page mask-gradient-wave">

      <div className="bg-mask-layer" />
      <div className="blend-bottom" />
        {/* ── HERO ── */}
        <div className="section-hero">
          <AnimatedH1>Articole</AnimatedH1>
          <AnimatedH3>
            <span className="h3-hero">Sfaturi și noutăți pentru zâmbetul tău perfect</span>
          </AnimatedH3>
        </div>

        {/* ── ROWS ── */}
        <div className="news-rows-wrapper">

          {/* Row 1 — card mare + 3 mici */}
          <div className="news-row">
            <NewsCard article={articles[0]} index={0} />
            {articles.slice(1, 4).map((article, i) => (
              <NewsCard key={article.id} article={article} index={i + 1} />
            ))}
          </div>

          {/* Row 2 */}
          <div className="news-row">
            {articles.slice(4, 8).map((article, i) => (
              <NewsCard key={article.id} article={article} index={i} />
            ))}
          </div>

          {/* Row 3 */}
          <div className="news-row">
            {articles.slice(8, 12).map((article, i) => (
              <NewsCard key={article.id} article={article} index={i} />
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Articole;