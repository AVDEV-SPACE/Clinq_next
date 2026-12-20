"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────
const IMG_EXPANDED  = 400;   // px — active row image height
const IMG_COLLAPSED = 80;    // px — inactive row image height

const TEXT_PRIMARY   = "#fffcf5";
const TEXT_SECONDARY = "rgba(255,252,245,0.55)";
const TEXT_TERTIARY  = "rgba(255,252,245,0.35)";
const ACCENT         = "#c8a97e";

// ─────────────────────────────────────────────────────────────────────────────
// AnimatedH1
// ─────────────────────────────────────────────────────────────────────────────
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
    <div ref={ref}>
      {lines.map((line, i) => (
        <div key={i} style={{ overflow: "hidden", ...(tight ? { lineHeight: "0.9" } : {}) }}>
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

// ─────────────────────────────────────────────────────────────────────────────
// CaseRow
//
// progress [0 → 1]: 0 = fully collapsed/inactive, 1 = fully expanded/active
// Driven directly from scroll — no spring, raw values so it tracks 1:1
//
// PERF NOTE: am scos animația de `filter` (brightness/saturate) de pe imagine.
// `filter` e o proprietate care aproape mereu forțează compositing necompusă
// (software rendering) — cu 8 rânduri animate simultan asta explica cele
// "34 de elemente animate necompuse" din raportul Lighthouse. Efectul de
// întunecare e păstrat 100% doar din overlay-ul negru (opacity, compusă = ieftină).
// ─────────────────────────────────────────────────────────────────────────────
const CaseRow = ({
  caz,
  index,
  progress,
  rowRef,
}: {
  caz: Caz;
  index: number;
  progress: number;   // 0→1 scroll-driven
  rowRef: (el: HTMLDivElement | null) => void;
}) => {
  const tagList = caz.tags.split("·").map((t) => t.trim());

  const imgH        = IMG_COLLAPSED + progress * (IMG_EXPANDED - IMG_COLLAPSED);
  const nameOp      = 0.3 + progress * 0.7;
  const descOp      = progress;
  const descMaxH    = progress * 260;   // raw height, no spring
  const imgScale    = 1.06 - progress * 0.06;
  const overlayOp   = 0.75 - progress * 0.6;   // 0.75 (întunecat) → 0.15 (activ), înlocuiește filter-ul

  return (
    <div
      ref={rowRef}
      className="case-row"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0 4rem",
        borderBottom: "0.5px solid rgba(255,252,245,0.1)",
        cursor: "default",
      }}
    >
      {/* ── Left: image ── */}
      <div style={{ overflow: "hidden", position: "relative", height: imgH }}>
        <Image
          src={caz.image}
          alt={caz.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{
            objectFit: "cover",
            objectPosition: "center top",
            transform: `scale(${imgScale})`,
            transformOrigin: "center center",
            willChange: "transform",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            opacity: overlayOp,
            pointerEvents: "none",
            willChange: "opacity",
          }}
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
      </div>

      {/* ── Right: text ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "2rem 0",
          gap: "0.9rem",
        }}
      >
        {/* Title — always visible, opacity tied to active state */}
        <p
          style={{
            fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
            fontSize: "clamp(1.4rem, 2.2vw, 2.2rem)",
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            color: TEXT_PRIMARY,
            margin: 0,
            opacity: nameOp,
            willChange: "opacity",
          }}
        >
          {caz.name}
        </p>

        {/* Detail block — height + opacity from progress, no motion spring */}
        <div
          style={{
            overflow: "hidden",
            maxHeight: `${descMaxH}px`,
            opacity: descOp,
            willChange: "max-height, opacity",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.4rem" }}>
            {/* Tags */}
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
              <p
                style={{
                  fontSize: "0.85rem",
                  lineHeight: 1.85,
                  color: TEXT_SECONDARY,
                  maxWidth: "28rem",
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                {caz.desc}
              </p>
            )}
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 300,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: TEXT_TERTIARY,
                margin: 0,
              }}
            >
              {caz.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Sample data
// ─────────────────────────────────────────────────────────────────────────────
export const cazuriExemplu: Caz[] = [
  {
    name: "Zâmbet Hollywood complet",
    tags: "Fațete ceramice · Albire profesională",
    year: "2025",
    desc: "8 fațete din ceramică presată E-max pe arcada superioară, rezultat natural și luminos obținut în doar două ședințe.",
    image: "https://images.unsplash.com/photo-1581362072978-14998d01fdaa?w=800&q=80",
  },
  {
    name: "Restaurare completă arcadă",
    tags: "Coroane zirconiu · Implantologie",
    year: "2025",
    desc: "Reconstrucție totală a arcadei superioare prin 4 implanturi și coroane din zirconiu integral, durată tratament 6 luni.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
  },
  {
    name: "Corecție ortodontică adultă",
    tags: "Aparat invizibil · Retenție fixă",
    year: "2024",
    desc: "Tratament cu alignere transparente pe 14 luni, corijând înghesuirea și ocluzia adâncă fără aparat metalic.",
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80",
  },
  {
    name: "Gingivoplastie estetică",
    tags: "Chirurgie gingivală · Composite direct",
    year: "2024",
    desc: "Remodelarea conturului gingival și restaurarea cu composite a 6 dinți frontali — zâmbet simetric în o singură zi.",
    image: "https://images.unsplash.com/photo-1598256989014-2b59b5e35c39?w=800&q=80",
  },
  {
    name: "Implant unitar cu încarcare imediată",
    tags: "Implant titan · Coroană provizorie imediată",
    year: "2024",
    desc: "Extracție și implant în aceeași ședință, coroană provizorie montată în 48h — fără perioadă edentată.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    name: "Albire profesională combinată",
    tags: "Albire cabinet · Gutiere acasă",
    year: "2023",
    desc: "Protocol combinat: albire în cabinet cu lampă LED + gutiere de menținere acasă — 8 nuanțe mai alb în 3 zile.",
    image: "https://images.unsplash.com/photo-1559589689-577aabd1db4f?w=800&q=80",
  },
  {
    name: "Reconstrucție după traumă",
    tags: "Compozit stratificat · Coroane provizorii",
    year: "2023",
    desc: "Refacerea a doi incisivi fracturați prin reconstrucție stratificată cu composite nano-hibrid, aspect identic dinților naturali.",
    image: "https://images.unsplash.com/photo-1643114374396-a8a6cdb2a3ee?w=800&q=80",
  },
  {
    name: "Proteză totală pe implanturi",
    tags: "All-on-4 · Proteză fixă",
    year: "2023",
    desc: "Reabilitare totală pe 4 implanturi, proteză fixă din zirconiu — pacient edentat total, rezultat definitiv în 5 zile.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Main component
//
// SCROLL ARCHITECTURE — matches estrela.studio/services exactly:
//
//   • Normal page scroll (NO sticky)
//   • Active row = closest center to viewport anchor (40% from top)
//   • Target progress: 0→1 raw from scroll position
//   • Displayed progress: lerped toward target each rAF frame
//     → produces the smooth ease-in-out deceleration from the original
//       Framer Motion [0.83, 0, 0.17, 1] transition, but scroll-driven
//
// LERP factor 0.085 per frame ≈ 850ms settle time at 60fps
// (matches duration:0.85 ease:[0.83,0,0.17,1] from the original CaseRow)
//
// PERF NOTE: bucla rAF rula la NESFÂRȘIT, chiar și după ce toate rândurile
// ajungeau la target (progress stabil) și chiar dacă userul nu mai scrolla
// deloc — asta consuma CPU/GPU continuu și genera „forced reflow" din citirea
// getBoundingClientRect() în fiecare frame. Acum bucla se oprește automat
// când toate valorile sunt stabile și pornește doar la scroll/resize.
// ─────────────────────────────────────────────────────────────────────────────

// Cubic ease-out applied to the lerp factor so fast scrolls decelerate naturally
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const LERP_FACTOR = 0.085; // per frame — tune here to change speed feel
const ANCHOR_PCT  = 0.40;  // 40% from top of viewport
const ZONE        = 220;   // px — transition zone radius around anchor

export default function HeroCases({ cazuri }: HeroCasesProps) {
  const rowRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number | null>(null);
  const runningRef = useRef(false);

  // target  = raw scroll-computed value (0→1), updated on scroll events
  // current = lerped display value, updated every rAF frame
  const targetRef  = useRef<number[]>(cazuri.map(() => 0));
  const currentRef = useRef<number[]>(cazuri.map(() => 0));
  const [progSnapshot, setProgSnapshot] = useState<number[]>(cazuri.map(() => 0));

  // Compute raw target progress from current scroll position
  const computeTargets = useCallback(() => {
    const anchor = window.innerHeight * ANCHOR_PCT;
    cazuri.forEach((_, i) => {
      const el = rowRefs.current[i];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rowCenter = rect.top + rect.height / 2;
      const dist = Math.abs(rowCenter - anchor);
      targetRef.current[i] = Math.max(0, 1 - dist / ZONE);
    });
  }, [cazuri]);

  // rAF loop: lerp current → target every frame, push snapshot when changed.
  // Se auto-oprește când nu mai e nimic de animat (anyChanged = false).
  const loop = useCallback(() => {
    computeTargets();

    let anyChanged = false;
    currentRef.current = currentRef.current.map((cur, i) => {
      const target = targetRef.current[i];
      const diff   = target - cur;
      if (Math.abs(diff) < 0.001) {
        if (cur !== target) { anyChanged = true; return target; }
        return cur;
      }
      anyChanged = true;
      const ease   = easeOutCubic(Math.abs(diff));
      const factor = LERP_FACTOR + ease * 0.03;
      return cur + diff * factor;
    });

    if (anyChanged) {
      setProgSnapshot([...currentRef.current]);
      rafRef.current = requestAnimationFrame(loop);
    } else {
      // nimic de mai animat — oprim bucla, nu o mai reprogramăm
      runningRef.current = false;
      rafRef.current = null;
    }
  }, [computeTargets]);

  // Pornește bucla doar dacă nu rulează deja
  const ensureLoopRunning = useCallback(() => {
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(loop);
    }
  }, [loop]);

  useEffect(() => {
    // Prima rulare (poziționare inițială) + pornire pe scroll/resize
    ensureLoopRunning();

    const onScrollOrResize = () => ensureLoopRunning();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, [ensureLoopRunning]);

  const lastProgress = progSnapshot[cazuri.length - 1] ?? 0;

  return (
<section className="mask-gradient-wave hc1-section">
  <div className="bg-mask-layer" />
  <div className="blend-top" />
  <div className="blend-bottom" />


      {/* ── Header ── */}
      <div
        className="hc1-header"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "4rem 3rem 2.5rem",
          borderBottom: "0.5px solid rgba(255,252,245,0.1)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <AnimatedH1MultiLine
          lines={["Proceduri", "profesionale"]}
          baseDelay={0.02}
          tight={true}
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="hc1-meta"
          style={{ textAlign: "right", paddingBottom: "0.3rem" }}
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            style={{ display: "block", marginLeft: "auto" }}
            aria-hidden="true"
          >
            <path
              d="M12 3c-3.5 0-6.5 2.1-6.5 5.6 0 1.7.4 2.9.9 4.8.5 1.9.8 3.7 1.2 5.4.3 1.2.9 2.2 1.7 2.2.9 0 1.2-1.2 1.5-2.7.3-1.4.4-2.8 1.2-2.8s.9 1.4 1.2 2.8c.3 1.5.6 2.7 1.5 2.7.8 0 1.4-1 1.7-2.2.4-1.7.7-3.5 1.2-5.4.5-1.9.9-3.1.9-4.8C18.5 5.1 15.5 3 12 3Z"
              stroke={ACCENT}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="hc1-meta-label"
            style={{
              fontSize: "0.72rem",
              fontWeight: 300,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TEXT_TERTIARY,
            }}
          >
            grija pentru fiecare pacient
          </span>
        </motion.div>
      </div>

      {/* ── Case rows ── */}
      <div className="hc1-rows" style={{ padding: "0 3rem", position: "relative", zIndex: 1 }}>
        {cazuri.map((caz, i) => (
          <CaseRow
            key={i}
            caz={caz}
            index={i}
            progress={progSnapshot[i] ?? 0}
            rowRef={(el) => { rowRefs.current[i] = el; }}
          />
        ))}
      </div>

      {/* ── Footer ── */}
      <div
        ref={footerRef}
        className="hc1-footer"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "2rem 3rem",
          borderTop: "0.5px solid rgba(255,252,245,0.1)",
          opacity: lastProgress > 0.5 ? 1 : 0,
          transition: "opacity 0.6s ease",
          position: "relative",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 300,
            letterSpacing: "0.03em",
            color: TEXT_TERTIARY,
            fontStyle: "italic",
          }}
        >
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
            color: "#fffcf5",
            textDecoration: "none",
            background:
              "linear-gradient(-90deg,#7c2d12 0%,#ea580c 35%,#f97316 65%,#fb923c 100%)",
            padding: "10px 20px",
            borderRadius: "100px",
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
            <path
              d="M1 7h12M7 1l6 6-6 6"
              stroke="#fffcf5"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}