"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
interface TarifRow {
  tratament: string;
  pret: string;
  indent?: boolean;
}

interface Tratament {
  name: string;
  shortDesc: string;
  longDesc: string[];
  bullets?: string[];
  tags: string;
  href: string;
  icon: React.ReactNode;
  stat?: string;
  statLabel?: string;
  tarife: TarifRow[];
  tarifNote?: string;
  imgSrc: string; // imagine descriptivă
}

// ─────────────────────────────────────────────────────────────────────────────
// Design tokens
// ─────────────────────────────────────────────────────────────────────────────
const TEXT_PRIMARY   = "#fffcf5";
const TEXT_SECONDARY = "rgba(255,252,245,0.55)";
const TEXT_TERTIARY  = "rgba(255,252,245,0.32)";
const ACCENT         = "#c8a97e";
const BORDER         = "0.5px solid rgba(255,252,245,0.1)";
const BG_DARK        = "#1a0e0a";
const BG_MODAL       = "#1f1008";
const GRAD_CSS       = "linear-gradient(-90deg,#7c2d12 0%,#ea580c 35%,#f97316 65%,#fb923c 100%)";

// ─────────────────────────────────────────────────────────────────────────────
// Scroll constants
// ─────────────────────────────────────────────────────────────────────────────
const IMG_EXPANDED  = 340;
const IMG_COLLAPSED = 72;
const LERP_FACTOR   = 0.085;
const ANCHOR_PCT    = 0.40;
const ZONE          = 220;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// ─────────────────────────────────────────────────────────────────────────────
// SVG Icons (rămân aceleași)
// ─────────────────────────────────────────────────────────────────────────────
const GradDef = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
      <stop stopColor="#852b0d"/>
      <stop offset="0.5" stopColor="#f0722f"/>
      <stop offset="1" stopColor="#fb923c"/>
    </linearGradient>
  </defs>
);

const IconObturatii  = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig1"/><rect x="3" y="3" width="7" height="7" rx="1" stroke="url(#ig1)" strokeWidth="1.5"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="url(#ig1)" strokeWidth="1.5"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="url(#ig1)" strokeWidth="1.5"/><path d="M14 17.5h7M17.5 14v7" stroke="url(#ig1)" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const IconEstetica   = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig2"/><path d="M12 3C8 3 4 6 4 10c0 2.5 1.5 4.5 3 6l5 5 5-5c1.5-1.5 3-3.5 3-6 0-4-4-7-8-7z" stroke="url(#ig2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 8v4M10 10h4" stroke="url(#ig2)" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const IconProfilaxie = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig3"/><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z" stroke="url(#ig3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconEndodontie = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig4"/><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.12a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" stroke="url(#ig4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconChirurgie  = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig5"/><path d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121M7.5 21H3a1 1 0 01-1-1v-4.5a1 1 0 01.293-.707l9-9a1 1 0 011.414 0l4.5 4.5a1 1 0 010 1.414l-9 9A1 1 0 017.5 21z" stroke="url(#ig5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconProtetica  = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig6"/><path d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" stroke="url(#ig6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconOrtodontie = () => (<svg width="44" height="44" viewBox="0 0 24 24" fill="none"><GradDef id="ig7"/><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" stroke="url(#ig7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);

// ─────────────────────────────────────────────────────────────────────────────
// Date tratamente cu IMAGINI DESCRIPTIVE din Servicii
// ─────────────────────────────────────────────────────────────────────────────
export const tratamenteData: Tratament[] = [
  {
    name: "Obturații",
    shortDesc: "Reconstrucția dinților deteriorați de carii pentru redarea funcției și formei normale.",
    longDesc: [
      "Obturația este o metodă de reconstrucție a unui dinte deteriorat de carii, pentru a-i reda funcția și forma normală.",
      "Medicul dentist îndepărtează întâi țesutul dentar afectat, curăță zona, apoi astupă cavitatea cu material de obturație compozit sau glasionomer, adaptat cromatic dintelui natural.",
    ],
    tags: "Compozit fotopolimerizabil · Glasionomer · Reconstrucție bont · Pivot fibră sticlă",
    href: "/servicii/obturatii",
    icon: <IconObturatii />,
    stat: "1–2",
    statLabel: "ședințe",
    imgSrc: "/assets/cabinet.avif",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Obturație Glasionomer", pret: "100 RON" },
      { tratament: "Obturație compozit 1 suprafață", pret: "250 RON" },
      { tratament: "Obturație compozit 2 suprafețe", pret: "300 RON" },
      { tratament: "Obturație compozit 3 suprafețe", pret: "350 RON" },
      { tratament: "Obturație compozit dinte devitalizat (monoradicular)", pret: "300 RON" },
      { tratament: "Obturație compozit dinte devitalizat (pluriradicular)", pret: "400 RON" },
      { tratament: "Reconstrucție bont cu build-up", pret: "250 RON" },
      { tratament: "Reconstrucție bont (pivot fibră sticlă + compozit)", pret: "300 RON" },
    ],
  },
  {
    name: "Estetică dentară",
    shortDesc: "Soluții de reabilitare orală cu fațete și coroane ceramice pentru cel mai bun zâmbet al tău.",
    longDesc: [
      "Estetica dentară se ocupă cu redarea pacienților a celei mai bune versiuni a zâmbetului lor, prin proceduri ce cresc încrederea de sine și calitatea vieții sociale.",
    ],
    bullets: [
      "Forma dinților",
      "Mici înghesuiri dentare",
      "Dimensiunea dinților",
      "Spațiile interdentare",
      "Denivelările dentare",
      "Culoarea dinților",
    ],
    tags: "Fațete E-max · Fațetare directă · Albire ZOOM! · Composite frontal",
    href: "/servicii/estetica-dentara",
    icon: <IconEstetica />,
    stat: "2–5",
    statLabel: "ședințe",
    imgSrc: "/assets/salon.avif",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Fațetare directă dinte frontal", pret: "500 RON" },
      { tratament: "Albire dentală (ambele arcade)", pret: "600 RON" },
    ],
  },
  {
    name: "Profilaxie",
    shortDesc: "Prevenirea apariției cariei dentare și a afecțiunilor gingivale printr-o igienizare profesională regulată.",
    longDesc: [
      "Profilaxia este specializarea stomatologiei ce are în vedere prevenirea cariei dentare și a afecțiunilor gingivale sau tratarea acestora dintr-un stadiu incipient.",
      "Tratamentele profilactice sunt accesibile ca și cost, dar esențiale pentru sănătatea orală pe termen lung. Controlul regulat la 6 luni este cea mai eficientă formă de prevenție.",
    ],
    tags: "Detartraj ultrasonic · Air Flow · Periaj profesional · Fluorizare",
    href: "/servicii/profilaxie",
    icon: <IconProfilaxie />,
    stat: "1",
    statLabel: "ședință / 6 luni",
    imgSrc: "/assets/patient3.jfif",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Detartraj + periaj profesional / arcadă", pret: "100 RON" },
      { tratament: "Detartraj profesional cu Air Flow", pret: "300 RON" },
    ],
  },
  {
    name: "Endodonție",
    shortDesc: "Tratarea afecțiunilor pulpei dentare și a țesuturilor de susținere pentru salvarea dintelui.",
    longDesc: [
      "Amânarea tratării unei probleme la nivelul pulpei dentare poate duce la complicații serioase. Când nervul se inflamează, se degradează și formează bacterii ce ajung la vârful rădăcinii.",
    ],
    bullets: [
      "Durere spontană sau la masticație",
      "Sensibilitate la cald/rece",
      "Colorația dintelui",
      "Umflătură sau fistulă gingivală",
    ],
    tags: "Tratament de canal · Retratament · Devitalizare · Gangrenă",
    href: "/servicii/endodontie",
    icon: <IconEndodontie />,
    stat: "1–3",
    statLabel: "ședințe",
    imgSrc: "/assets/child-patient.webp",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Devitalizare pulpară chimică", pret: "150 RON" },
      { tratament: "Pulpectomie monoradiculară cu obturație radiculară", pret: "200 RON" },
      { tratament: "Pulpectomie pluriradiculară cu obturație radiculară", pret: "300 RON" },
      { tratament: "Retratament monoradicular cu obturație radiculară", pret: "300 RON" },
      { tratament: "Retratament pluriradicular cu obturație radiculară", pret: "400 RON" },
      { tratament: "Gangrenă dinte monoradicular cu obturație radiculară", pret: "300 RON" },
      { tratament: "Gangrenă dinte pluriradicular cu obturație radiculară", pret: "400 RON" },
    ],
  },
  {
    name: "Chirurgie dentară",
    shortDesc: "Intervenții chirurgicale la nivelul dinților, gingiilor și oaselor maxilare.",
    longDesc: [
      "Chirurgia dentară cuprinde un ansamblu de tratamente ce presupun repararea și realizarea unor corecții la nivelul dinților, gingiilor și oaselor maxilare printr-o intervenție chirurgicală realizată sub anestezie locală modernă.",
    ],
    tags: "Extracții · Implantologie · Chirurgie parodontală · Rezecție apicală",
    href: "/servicii/chirurgie",
    icon: <IconChirurgie />,
    stat: "Anestezie",
    statLabel: "locală modernă",
    imgSrc: "/assets/patient2.avif",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Extracție dinte parodontotic", pret: "100 RON" },
      { tratament: "Extracție dinte monoradicular", pret: "200 RON" },
      { tratament: "Extracție dinte pluriradicular", pret: "300 RON" },
      { tratament: "Extracție rest monoradicular", pret: "200 RON" },
      { tratament: "Extracție rest pluriradicular", pret: "300 RON" },
      { tratament: "Extracție molar de minte", pret: "300 RON" },
      { tratament: "Extracție dinte temporar (copii)", pret: "50 RON" },
      { tratament: "Chiuretaj subgingival", pret: "75 RON" },
      { tratament: "Alveolită postextracțională", pret: "200 RON" },
      { tratament: "Rezecție apicală", pret: "500 RON" },
    ],
  },
  {
    name: "Tratamente protetice",
    shortDesc: "Înlocuirea dinților lipsă și reabilitarea orală complexă a arcadelor dentare.",
    longDesc: [
      "Protetica dentară are în vedere înlocuirea dinților lipsă sau reabilitarea orală complexă a arcadelor dentare prin proteze fixe sau mobile, coroane, punți și lucrări protetice pe implanturi.",
    ],
    bullets: [
      "Proteze dentare fixe sau mobile",
      "Fațete dentare",
      "Coroane dentare",
      "Punți dentare",
      "Lucrări protetice pe implanturi",
    ],
    tags: "Proteze fixe · Proteze mobile · Coroane zirconiu CAD-CAM · All-on-4 / All-on-6",
    href: "/servicii/tratamente-protetice",
    icon: <IconProtetica />,
    stat: "5 000+",
    statLabel: "cazuri tratate",
    imgSrc: "/assets/services.png",
    tarife: [
      { tratament: "Consultație", pret: "100 RON" },
      { tratament: "Gutieră", pret: "250 RON" },
      { tratament: "Proteză totală mobilă", pret: "1.500 RON" },
      { tratament: "Proteză mobilă elastică", pret: "1.800 RON" },
      { tratament: "Proteză mobilă injectată", pret: "1.600 RON" },
      { tratament: "Proteză scheletată (sisteme speciale)", pret: "2.600 RON" },
      { tratament: "Proteză unilaterală (sisteme speciale)", pret: "1.400 RON" },
      { tratament: "Coroană acrilat", pret: "150 RON" },
      { tratament: "Intermediar acrilat", pret: "150 RON" },
      { tratament: "Coroană metalică Cr-Co", pret: "250 RON" },
      { tratament: "Intermediar metalic", pret: "250 RON" },
      { tratament: "Coroană metalo-ceramică", pret: "600 RON" },
      { tratament: "Intermediar metalo-ceramic", pret: "600 RON" },
      { tratament: "Coroană metalo-ceramică ONE", pret: "500 RON" },
      { tratament: "Intermediar metalo-ceramic ONE", pret: "500 RON" },
      { tratament: "Coroană ceramică zirconiu CAD-CAM", pret: "1.000 RON" },
      { tratament: "DCR", pret: "200 RON" },
      { tratament: "Cimentare / element", pret: "40 RON" },
      { tratament: "Ablație coroană / element", pret: "50 RON" },
      { tratament: "Rebazare proteză mobilă", pret: "200 RON" },
      { tratament: "Reparație proteză mobilă", pret: "100 RON" },
    ],
    tarifNote: "Prețurile lucrărilor protetice includ prețul de laborator. Prețurile în Euro se calculează la cursul BNR din ziua achitării.",
  },
  {
    name: "Ortodonție",
    shortDesc: "Corectarea anomaliilor dentomaxilare în colaborare cu medicul specialist ortodont.",
    longDesc: [
      "Ortodonția este specializarea medicinei dentare care se ocupă de corectarea anomaliilor dentomaxilare pentru o ocluzie sănătoasă și un zâmbet armonios.",
      "Consultațiile și aparatele ortodontice se realizează în colaborare cu medicul specialist ortodont Dr. Cojocariu Carolina.",
    ],
    tags: "Aparat metalic · Aparat ceramic · Alignere transparente · Retenție fixă",
    href: "/servicii/ortodontie",
    icon: <IconOrtodontie />,
    stat: "12–24",
    statLabel: "luni tratament",
    imgSrc: "/assets/patient.avif",
    tarife: [],
    tarifNote: "Prețurile sunt individualizate pe caz și pacient. Contactați clinica pentru o evaluare personalizată.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// AnimatedH1MultiLine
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
// ServiceModal
// ─────────────────────────────────────────────────────────────────────────────
const ServiceModal = ({
  tratament,
  onClose,
}: {
  tratament: Tratament;
  onClose: () => void;
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(10,4,2,0.82)",
          backdropFilter: "blur(6px)",
          zIndex: 9998,
        }}
      />

      <motion.div
        key="modal"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.45, ease: [0.83, 0, 0.17, 1] }}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(680px, 92vw)",
          maxHeight: "85vh",
          overflowY: "auto",
          background: BG_MODAL,
          border: BORDER,
          borderRadius: "4px",
          zIndex: 9999,
          padding: "0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            padding: "2rem 2rem 1.5rem",
            borderBottom: BORDER,
            position: "sticky",
            top: 0,
            background: BG_MODAL,
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ opacity: 0.9, flexShrink: 0 }}>{tratament.icon}</div>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
                  fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                  fontWeight: 500,
                  color: TEXT_PRIMARY,
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                {tratament.name}
              </h2>
              <p style={{ fontSize: "0.78rem", color: TEXT_TERTIARY, margin: "0.3rem 0 0", fontWeight: 300 }}>
                Dental Concept by Dr. Marinescu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Închide"
            style={{
              background: "none",
              border: BORDER,
              borderRadius: "50%",
              width: 36,
              height: 36,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: TEXT_SECONDARY,
              flexShrink: 0,
              transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = TEXT_PRIMARY)}
            onMouseLeave={e => (e.currentTarget.style.color = TEXT_SECONDARY)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div style={{ padding: "1.8rem 2rem", display: "flex", flexDirection: "column", gap: "1.8rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {tratament.longDesc.map((p, i) => (
              <p key={i} style={{ fontSize: "0.88rem", lineHeight: 1.8, color: TEXT_SECONDARY, fontWeight: 300, margin: 0 }}>
                {p}
              </p>
            ))}
            {tratament.bullets && (
              <ul style={{ margin: "0.25rem 0 0", paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                {tratament.bullets.map((b, i) => (
                  <li key={i} style={{ fontSize: "0.84rem", color: TEXT_SECONDARY, fontWeight: 300, lineHeight: 1.6 }}>
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tratament.tags.split("·").map(t => t.trim()).map(tag => (
              <span
                key={tag}
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: ACCENT,
                  border: `0.5px solid ${ACCENT}`,
                  padding: "3px 10px",
                  borderRadius: "100px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            <p
              style={{
                fontSize: "0.6rem",
                fontWeight: 400,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: TEXT_TERTIARY,
                margin: "0 0 0.85rem",
              }}
            >
              Tarife 2025
            </p>

            {tratament.tarife.length === 0 ? (
              <p style={{ fontSize: "0.88rem", color: TEXT_SECONDARY, fontWeight: 300, fontStyle: "italic" }}>
                {tratament.tarifNote}
              </p>
            ) : (
              <div
                style={{
                  border: BORDER,
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                {tratament.tarife.map((row, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: row.indent ? "0.55rem 1.2rem 0.55rem 2rem" : "0.65rem 1.2rem",
                      borderBottom: i < tratament.tarife.length - 1 ? BORDER : "none",
                      background: i % 2 === 0 ? "rgba(255,252,245,0.02)" : "transparent",
                      gap: "1rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: row.indent ? "0.78rem" : "0.82rem",
                        color: row.indent ? TEXT_TERTIARY : TEXT_SECONDARY,
                        fontWeight: 300,
                        flex: 1,
                      }}
                    >
                      {row.tratament}
                    </span>
                    <span
                      style={{
                        fontSize: "0.82rem",
                        color: row.pret ? ACCENT : TEXT_TERTIARY,
                        fontWeight: 500,
                        flexShrink: 0,
                        fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
                      }}
                    >
                      {row.pret || "—"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tratament.tarifNote && tratament.tarife.length > 0 && (
              <p style={{ fontSize: "0.72rem", color: TEXT_TERTIARY, fontWeight: 300, margin: "0.85rem 0 0", fontStyle: "italic", lineHeight: 1.6 }}>
                * {tratament.tarifNote}
              </p>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1.25rem 2rem",
            borderTop: BORDER,
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link
            href={tratament.href}
            style={{
              fontSize: "0.72rem",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TEXT_TERTIARY,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = TEXT_PRIMARY)}
            onMouseLeave={e => (e.currentTarget.style.color = TEXT_TERTIARY)}
          >
            Pagina serviciului
            <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link
            href="/Prog-custom"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: "0.76rem",
              fontWeight: 500,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#fffcf5",
              textDecoration: "none",
              background: GRAD_CSS,
              padding: "9px 18px",
              borderRadius: "100px",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            Programează-te
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="#fffcf5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// TreatmentRow — cu IMAGINE DESCRIPTIVĂ
// ─────────────────────────────────────────────────────────────────────────────
const TreatmentRow = ({
  tratament,
  index,
  progress,
  rowRef,
  onOpenModal,
}: {
  tratament: Tratament;
  index: number;
  progress: number;
  rowRef: (el: HTMLDivElement | null) => void;
  onOpenModal: () => void;
}) => {
  const tagList = tratament.tags.split("·").map(t => t.trim());

  const panelH    = IMG_COLLAPSED + progress * (IMG_EXPANDED - IMG_COLLAPSED);
  const nameOp    = 0.3 + progress * 0.7;
  const descOp    = progress;
  const descMaxH  = progress * 340;
  const iconScale = 0.85 + progress * 0.15;
  const statOp    = progress;

  return (
    <div
      ref={rowRef}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0 4rem",
        borderBottom: BORDER,
        cursor: "default",
      }}
    >
      {/* ── Stânga: panel cu IMAGINE DESCRIPTIVĂ ── */}
      <div
        style={{
          overflow: "hidden",
          position: "relative",
          height: panelH,
          background: `rgba(${20 + progress * 8 | 0}, ${10 + progress * 4 | 0}, ${6 + progress * 3 | 0}, 1)`,
        }}
      >
        {/* Imaginea de fundal */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.3 + progress * 0.5,
            transform: `scale(${0.9 + progress * 0.1})`,
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <Image
            src={tratament.imgSrc}
            alt={tratament.name}
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>

        {/* Overlay gradient pentru lizibilitate */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, 
              rgba(26,14,10,${0.3 + progress * 0.4}) 0%, 
              rgba(26,14,10,${0.5 + progress * 0.3}) 100%)`,
            pointerEvents: "none",
          }}
        />

        <span
          style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
            fontSize: "0.72rem",
            fontStyle: "italic",
            color: TEXT_TERTIARY,
            zIndex: 2,
          }}
        >
          (0{index + 1})
        </span>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.2rem",
            transform: `scale(${iconScale})`,
            zIndex: 2,
          }}
        >
          <div style={{ 
            opacity: 0.85 + progress * 0.15,
            filter: `drop-shadow(0 4px 20px rgba(0,0,0,${0.3 + progress * 0.3}))`
          }}>
            {tratament.icon}
          </div>
          {tratament.stat && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.2rem",
                opacity: statOp,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
                  fontSize: "2rem",
                  fontWeight: 400,
                  lineHeight: 1,
                  color: TEXT_PRIMARY,
                  textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                }}
              >
                {tratament.stat}
              </span>
              <span
                style={{
                  fontSize: "0.62rem",
                  fontWeight: 300,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: TEXT_TERTIARY,
                  textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                }}
              >
                {tratament.statLabel}
              </span>
            </div>
          )}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "1rem",
            right: "1rem",
            height: "1px",
            background: `linear-gradient(90deg, transparent, rgba(200,169,126,${progress * 0.4}), transparent)`,
            zIndex: 2,
          }}
        />
      </div>

      {/* ── Dreapta: text ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "2rem 0",
          gap: "0.9rem",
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
            opacity: nameOp,
          }}
        >
          {tratament.name}
        </p>

        <div
          style={{
            overflow: "hidden",
            maxHeight: `${descMaxH}px`,
            opacity: descOp,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.4rem" }}>
            <p
              style={{
                fontSize: "0.88rem",
                lineHeight: 1.75,
                color: TEXT_SECONDARY,
                maxWidth: "28rem",
                fontWeight: 300,
                margin: 0,
              }}
            >
              {tratament.shortDesc}
            </p>
            <div style={{ width: "2.5rem", height: "0.5px", background: "rgba(255,252,245,0.15)" }} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {tagList.map(tag => (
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

            <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginTop: "0.2rem", flexWrap: "wrap" }}>
              <button
                onClick={onOpenModal}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: "0.72rem",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: ACCENT,
                  background: "none",
                  border: `0.5px solid ${ACCENT}`,
                  padding: "6px 14px",
                  borderRadius: "100px",
                  cursor: "pointer",
                  transition: "background 0.2s, color 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget).style.background = ACCENT;
                  (e.currentTarget).style.color = "#1a0e0a";
                }}
                onMouseLeave={e => {
                  (e.currentTarget).style.background = "none";
                  (e.currentTarget).style.color = ACCENT;
                }}
              >
                Tarife & detalii
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>

              <Link
                href={tratament.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.72rem",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: TEXT_TERTIARY,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = TEXT_PRIMARY)}
                onMouseLeave={e => (e.currentTarget.style.color = TEXT_TERTIARY)}
              >
                Pagina serviciului
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// HeroCases2 — componenta principală
// ─────────────────────────────────────────────────────────────────────────────
export default function HeroCases2 () {
  const tratamente = tratamenteData;

  const rowRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef    = useRef<number | null>(null);
  const targetRef = useRef<number[]>(tratamente.map(() => 0));
  const currentRef = useRef<number[]>(tratamente.map(() => 0));
  const [progSnapshot, setProgSnapshot] = useState<number[]>(tratamente.map(() => 0));
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const computeTargets = useCallback(() => {
    const anchor = window.innerHeight * ANCHOR_PCT;
    tratamente.forEach((_, i) => {
      const el = rowRefs.current[i];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rowCenter = rect.top + rect.height / 2;
      const dist = Math.abs(rowCenter - anchor);
      targetRef.current[i] = Math.max(0, 1 - dist / ZONE);
    });
  }, [tratamente]);

  const loop = useCallback(() => {
    rafRef.current = requestAnimationFrame(loop);
    computeTargets();
    let anyChanged = false;
    currentRef.current = currentRef.current.map((cur, i) => {
      const target = targetRef.current[i];
      const diff = target - cur;
      if (Math.abs(diff) < 0.001) {
        if (cur !== target) { anyChanged = true; return target; }
        return cur;
      }
      anyChanged = true;
      const ease = easeOutCubic(Math.abs(diff));
      const factor = LERP_FACTOR + ease * 0.03;
      return cur + diff * factor;
    });
    if (anyChanged) setProgSnapshot([...currentRef.current]);
  }, [computeTargets]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
  }, [loop]);

  const lastProgress = progSnapshot[tratamente.length - 1] ?? 0;

  return (
    <>
      <section
        style={{
          background: "var(--bg-cases, #1a0e0a)",
          color: TEXT_PRIMARY,
          width: "100%",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "4rem 3rem 2.5rem",
            borderBottom: BORDER,
          }}
        >
          <AnimatedH1MultiLine lines={["Tratamente", "realizate"]} baseDelay={0.02} tight={true} />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            style={{ textAlign: "right", paddingBottom: "0.3rem" }}
          >
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-display-serif, 'Montserrat', serif)",
                fontSize: "2.4rem",
                fontWeight: 400,
                lineHeight: 1,
                color: TEXT_PRIMARY,
              }}
            >
              {tratamente.length}
            </span>
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 300,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: TEXT_TERTIARY,
              }}
            >
              specialități
            </span>
          </motion.div>
        </div>

        {/* Rows */}
        <div style={{ padding: "0 3rem" }}>
          {tratamente.map((t, i) => (
            <TreatmentRow
              key={i}
              tratament={t}
              index={i}
              progress={progSnapshot[i] ?? 0}
              rowRef={el => { rowRefs.current[i] = el; }}
              onOpenModal={() => setActiveModal(i)}
            />
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "2rem 3rem",
            borderTop: BORDER,
            opacity: lastProgress > 0.5 ? 1 : 0,
            transition: "opacity 0.6s ease",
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
            Toate tratamentele sunt realizate cu materiale certificate CE · Protocoale clinice verificate
          </span>
          <Link
            href="/Prog-custom"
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
              background: GRAD_CSS,
              padding: "10px 20px",
              borderRadius: "100px",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            <p style={{ margin: 0, color: "#fffcf5" }}>Programează consultație</p>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="#fffcf5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Modal */}
      {activeModal !== null && (
        <ServiceModal
          tratament={tratamente[activeModal]}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}