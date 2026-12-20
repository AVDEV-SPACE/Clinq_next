"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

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
          style={{ overflow: "hidden", ...(tight ? { margin: 0, padding: 0, lineHeight: "0.9" } : {}) }}
        >
          <h1 className="page-title" style={{ margin: 0, padding: 0 }}>
            <motion.div
              className="gradient-text"
              style={{ display: "inline-block" }}
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : { y: "100%" }}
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

interface Caz {
  name: string;
  tags: string;
  year: string;
  image: string;
  desc?: string;
}

interface HeroCasesProps {
  cazuri: Caz[];
}

const IMG_OPEN   = 420;
const IMG_CLOSED = 110;

const TEXT_PRIMARY   = "#fffcf5";
const TEXT_SECONDARY = "rgba(255, 252, 245, 0.55)";
const TEXT_TERTIARY  = "rgba(255, 252, 245, 0.35)";
const ACCENT         = "#c8a97e";

const CaseRow = ({
  caz,
  index,
  isActive,
  onClick,
}: {
  caz: Caz;
  index: number;
  isActive: boolean;
  onClick: () => void;
}) => {
  const tagList = caz.tags.split("·").map((t) => t.trim());

  return (
    <div
      onClick={onClick}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0 4rem",
        borderBottom: "0.5px solid rgba(255,252,245,0.1)",
        cursor: "pointer",
      }}
    >
      {/* TEXT stânga */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "2rem 0",
          gap: "0.9rem",
          order: 1,
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
            fontSize: "clamp(1.4rem, 2.2vw, 2.2rem)",
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            color: TEXT_PRIMARY,
            margin: 0,
            opacity: isActive ? 1 : 0.35,
            transition: "opacity 0.4s ease",
          }}
        >
          {caz.name}
        </p>

        <motion.div
          initial={false}
          animate={{ opacity: isActive ? 1 : 0, height: isActive ? "auto" : 0 }}
          transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
          style={{ overflow: "hidden" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.4rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {tagList.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: ACCENT,
                    border: `0.5px solid ${ACCENT}`,
                    padding: "4px 12px",
                    borderRadius: "100px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div style={{ width: "2.5rem", height: "0.5px", background: "rgba(255,252,245,0.2)" }} />
            {caz.desc && (
              <p style={{ fontSize: "0.85rem", lineHeight: 1.85, color: TEXT_SECONDARY, maxWidth: "28rem", fontWeight: 300, margin: 0 }}>
                {caz.desc}
              </p>
            )}
            <p style={{ fontSize: "0.68rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: TEXT_TERTIARY, margin: 0 }}>
              {caz.year}
            </p>
          </div>
        </motion.div>
      </div>

      {/* IMAGINE dreapta */}
      <motion.div
        style={{ overflow: "hidden", position: "relative", order: 2 }}
        animate={{ height: isActive ? IMG_OPEN : IMG_CLOSED }}
        transition={{ duration: 0.85, ease: [0.83, 0, 0.17, 1] }}
      >
        <motion.img
          src={caz.image}
          alt={caz.name}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
          animate={{
            scale: isActive ? 1 : 1.06,
            filter: isActive ? "brightness(0.92) saturate(1)" : "brightness(0.45) saturate(0.5)",
          }}
          transition={{ duration: 0.85, ease: [0.83, 0, 0.17, 1] }}
        />
        <motion.div
          style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)", pointerEvents: "none" }}
          animate={{ opacity: isActive ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        />
        <span
          style={{
            position: "absolute",
            bottom: "0.8rem",
            left: "1rem",
            fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
            fontSize: "0.78rem",
            fontStyle: "italic",
            color: "rgba(255,252,245,0.6)",
          }}
        >
          (0{index + 1})
        </span>
      </motion.div>
    </div>
  );
};

// ─── Date exemplu cu imagini descriptive per caz ──────────────────────────────
// Înlocuiește `cazuri` din props cu datele tale reale;
// imaginile de mai jos sunt placeholder-e Unsplash relevante pentru fiecare caz.
export const cazuriExemplu: Caz[] = [
  {
    name: "Zâmbet Hollywood complet",
    tags: "Fațete ceramice · Albire profesională",
    year: "2025",
    desc: "8 fațete din ceramică presată E-max pe arcada superioară, rezultat natural și luminos obținut în doar două ședințe.",
    // Pacient care zâmbește — dentiție frontală
    image: "https://images.unsplash.com/photo-1581362072978-14998d01fdaa?w=800&q=80",
  },
  {
    name: "Restaurare completă arcadă",
    tags: "Coroane zirconiu · Implantologie",
    year: "2025",
    desc: "Reconstrucție totală a arcadei superioare prin 4 implanturi și coroane din zirconiu integral, durată tratament 6 luni.",
    // Zâmbet larg, dinți albi
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
  },
  {
    name: "Corecție ortodontică adultă",
    tags: "Aparat invizibil · Retenție fixă",
    year: "2024",
    desc: "Tratament cu alignere transparente pe 14 luni, corijând înghesuirea și ocluzia adâncă fără aparat metalic.",
    // Femeie zâmbind, dinți vizibili
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80",
  },
  {
    name: "Gingivoplastie estetică",
    tags: "Chirurgie gingivală · Composite direct",
    year: "2024",
    desc: "Remodelarea conturului gingival și restaurarea cu composite a 6 dinți frontali — zâmbet simetric în o singură zi.",
    // Aproape pe zâmbet, gingie vizibilă
    image: "https://images.unsplash.com/photo-1598256989014-2b59b5e35c39?w=800&q=80",
  },
  {
    name: "Implant unitar cu încarcare imediată",
    tags: "Implant titan · Coroană provizorie imediată",
    year: "2024",
    desc: "Extracție și implant în aceeași ședință, coroană provizorie montată în 48h — fără perioadă edentată.",
    // Zâmbet natural, luminos
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    name: "Albire profesională combinată",
    tags: "Albire cabinet · Gutiere acasă",
    year: "2023",
    desc: "Protocol combinat: albire în cabinet cu lampă LED + gutiere de menținere acasă — 8 nuanțe mai alb în 3 zile.",
    // Zâmbet radios, dinți albi
    image: "https://images.unsplash.com/photo-1559589689-577aabd1db4f?w=800&q=80",
  },
  {
    name: "Reconstrucție după traumă",
    tags: "Compozit stratificat · Coroane provizorii",
    year: "2023",
    desc: "Refacerea a doi incisivi fracturați prin reconstrucție stratificată cu composite nano-hibrid, aspect identic dinților naturali.",
    // Aproape pe zâmbet, detaliu dinte
    image: "https://images.unsplash.com/photo-1643114374396-a8a6cdb2a3ee?w=800&q=80",
  },
  {
    name: "Proteză totală pe implanturi",
    tags: "All-on-4 · Proteză fixă",
    year: "2023",
    desc: "Reabilitare totală pe 4 implanturi, proteză fixă din zirconiu — pacient edentat total, rezultat definitiv în 5 zile.",
    // Persoană în vârstă zâmbind, confident
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
  },
];

// ─── Componenta principală ────────────────────────────────────────────────────
export default function HeroCases({ cazuri }: HeroCasesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const footerRef  = useRef(null);
  const isFooterInView = useInView(footerRef, { once: true, amount: 0.5 });

  useEffect(() => {
    const ANCHOR = 0.4;

    const handleScroll = () => {
      const anchor = window.innerHeight * ANCHOR;
      let closestIndex = 0;
      let closestDist  = Infinity;

      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const dist = Math.abs(rowCenter - anchor);
        if (dist < closestDist) {
          closestDist  = dist;
          closestIndex = i;
        }
      });

      setActiveIndex(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [cazuri.length]);

  return (
    <section
      className="hero-cases"
      style={{ background: "var(--bg-cases, #1a0e0a)", color: TEXT_PRIMARY, width: "100%" }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "4rem 3rem 2.5rem",
          borderBottom: "0.5px solid rgba(255,252,245,0.1)",
        }}
      >
        <AnimatedH1MultiLine lines={["Transformări", "înainte/după"]} baseDelay={0.02} tight={true} />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          style={{ textAlign: "right", paddingBottom: "0.3rem" }}
        >
          <span style={{ display: "block", fontFamily: "var(--font-display-serif, 'Montserrat', serif)", fontSize: "2.4rem", fontWeight: 400, lineHeight: 1, color: TEXT_PRIMARY }}>
            {cazuri.length}
          </span>
          <span style={{ fontSize: "0.72rem", fontWeight: 300, letterSpacing: "0.08em", textTransform: "uppercase", color: TEXT_TERTIARY }}>
            cazuri realizate
          </span>
        </motion.div>
      </div>

      {/* Cazuri */}
      <div style={{ padding: "0 3rem" }}>
        {cazuri.map((caz, i) => (
          <div key={i} ref={(el) => { rowRefs.current[i] = el; }}>
            <CaseRow
              caz={caz}
              index={i}
              isActive={activeIndex === i}
              onClick={() => setActiveIndex(i)}
            />
          </div>
        ))}
      </div>

      {/* Footer */}
      <motion.div
        ref={footerRef}
        initial={{ opacity: 0 }}
        animate={isFooterInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "2rem 3rem",
          borderTop: "0.5px solid rgba(255,252,245,0.1)",
        }}
      >
        <span style={{ fontSize: "0.72rem", fontWeight: 300, letterSpacing: "0.03em", color: TEXT_TERTIARY, fontStyle: "italic" }}>
          Toate cazurile sunt reale, cu acordul scris al pacienților
        </span>

        <Link
          href="/Servici"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: "0.78rem",
            fontWeight: 500,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            // ← culoare text cerută
            color: "#fffcf5",
            textDecoration: "none",
            background: "linear-gradient(-90deg, #7c2d12 0%, #ea580c 35%, #f97316 65%, #fb923c 100%)",
            padding: "10px 20px",
            borderRadius: "100px",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = "0.88";
            (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = "1";
            (e.currentTarget as HTMLElement).style.transform = "scale(1)";
          }}
        >
          <p style={{ margin: 0, color: "#fffcf5" }}>Descoperă serviciile</p>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M7 1l6 6-6 6" stroke="#fffcf5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}