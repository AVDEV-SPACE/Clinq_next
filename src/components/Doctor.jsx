"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

// ─── AnimatedH1 ───────────────────────────────────────────────────────────────
const AnimatedH1 = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// ─── StatItem ─────────────────────────────────────────────────────────────────
const StatItem = ({ value, label, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}
    >
      <span
        style={{
          fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
          fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
          fontWeight: 500,
          lineHeight: 1,
          color: "#1a0e0a",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize: "0.62rem",
          fontWeight: 400,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(26,14,10,0.45)",
          maxWidth: "9rem",
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </motion.div>
  );
};

// ─── Componenta principală ────────────────────────────────────────────────────
export default function FounderSection() {
  const imgRef    = useRef(null);
  const contentRef = useRef(null);
  const isImgInView     = useInView(imgRef,     { once: true, amount: 0.3 });
  const isContentInView = useInView(contentRef, { once: true, amount: 0.2 });

  return (
    <section
      className="founder-section"
      style={{
        background: "#f5f3ee",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="founder-container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "80vh",
        }}
      >
        {/* ══ COL STÂNGA — imagine + label ══════════════════════════════════ */}
        <div
          className="founder-image-col"
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "500px",
          }}
        >
          <motion.div
            ref={imgRef}
            style={{ position: "absolute", inset: 0 }}
            initial={{ scale: 1.06, opacity: 0 }}
            animate={isImgInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/assets/happy-patient2.webp"
              alt="Dr. Marinescu Dan"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              style={{
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
            {/* subtil gradient bottom */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "30%",
                background: "linear-gradient(to top, rgba(245,243,238,0.4), transparent)",
                pointerEvents: "none",
              }}
            />
          </motion.div>

          {/* ABOUT US label — top left, ca în referință */}
          <div
            style={{
              position: "absolute",
              top: "2rem",
              left: "2rem",
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <div
              style={{
                width: "1.5rem",
                height: "0.5px",
                background: "rgba(26,14,10,0.4)",
              }}
            />
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: 400,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(26,14,10,0.5)",
              }}
            >
              Despre noi
            </span>
          </div>
        </div>

        {/* ══ COL DREAPTA — titlu, text, statistici ══════════════════════════ */}
        <motion.div
          ref={contentRef}
          className="founder-content-col"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "5rem 4rem 5rem 5rem",
            gap: "2rem",
            borderLeft: "0.5px solid rgba(26,14,10,0.1)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isContentInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Titlu serif mare, 2 rânduri */}
          <div className="founder-title-wrapper">
            <AnimatedH1 delay={0.15}>
              <p
                style={{
                  fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
                  fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                  fontWeight: 500,
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  color: "#1a0e0a",
                  margin: 0,
                }}
              >
                Dr. Marinescu Dan
              </p>
            </AnimatedH1>
            <AnimatedH1 delay={0.28}>
              <p
                style={{
                  fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
                  fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                  color: "rgba(26,14,10,0.45)",
                  margin: 0,
                }}
              >
                Medic Specialist Stomatologie
              </p>
            </AnimatedH1>
          </div>

          {/* Separator linie */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isContentInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay: 0.3 }}
            style={{
              height: "0.5px",
              background: "rgba(26,14,10,0.12)",
              transformOrigin: "left center",
            }}
          />

          {/* Citat */}
          <div className="founder-quote">
            <p
              style={{
                fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
                fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
                fontStyle: "italic",
                lineHeight: 1.75,
                color: "rgba(26,14,10,0.6)",
                margin: 0,
              }}
            >
              „Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de
              artă care să le reflecte personalitatea."
            </p>
          </div>

          {/* Descriere */}
          <div className="founder-description">
            <p
              style={{
                fontSize: "0.85rem",
                lineHeight: 1.9,
                color: "rgba(26,14,10,0.5)",
                fontWeight: 300,
                margin: 0,
              }}
            >
              Dr. Marinescu este membru al Academiei Europene de Estetică
              Dentară și a tratat peste 5.000 de pacienți, specializându-se în
              cazuri complexe de reabilitare orală și estetică dentară avansată.
            </p>
          </div>

          {/* Separator înainte de statistici */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isContentInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: [0.83, 0, 0.17, 1], delay: 0.45 }}
            style={{
              height: "0.5px",
              background: "rgba(26,14,10,0.12)",
              transformOrigin: "left center",
            }}
          />

          {/* Statistici — 3 coloane ca în referință */}
          <div
            className="founder-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 0.5px 1fr 0.5px 1fr",
              alignItems: "center",
              gap: "0",
            }}
          >
            <StatItem value="5.000+" label="Pacienți Fericiți"    delay={0.2} />

            {/* divider vertical */}
            <div style={{ width: "0.5px", height: "3rem", background: "rgba(26,14,10,0.12)", justifySelf: "center" }} />

            <StatItem value="8"    label="Specialități medicale" delay={0.3} />

            {/* divider vertical */}
            <div style={{ width: "0.5px", height: "3rem", background: "rgba(26,14,10,0.12)", justifySelf: "center" }} />

            <StatItem value="4.8★"    label="din 111+ recenzii Google"        delay={0.4} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}