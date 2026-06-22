'use client'

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from 'next/image';
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles } from "@/components/Articole/articles/data/articles";
import "@/components/Articole/articlepage.css";

// ===============================================
// ANIMATED TEXT COMPONENTS - FIXED WITH useInView
// ===============================================

// Component for animated text reveal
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

// Component for animated paragraphs (text descriptiv)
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

// Component for animated headings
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

// ===============================================
// PARALLAX IMAGE COMPONENT - FIXED WITH SCALE ANIMATION
// ===============================================
const ParallaxImage = ({ src, alt, speed = -0.10 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <motion.div
      className="article-grid-item"
      ref={ref}
      initial={{ opacity: 0, scale: 0.65 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.65 }}
      transition={{
        duration: 0.85,
        ease: [0.15, 0.56, 0.35, 0.94],
      }}
    >
      <motion.div className="parallax-image-wrapper" style={{ y, position: 'relative' }}>
        <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
      </motion.div>
    </motion.div>
  );
};

// ===============================================
// ANIMATED HERO TITLE - FONT MARE + ANIMAȚIE
// ===============================================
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
        <div 
          key={lineIndex} 
          className="hero-title-line"
          style={{ 
            overflow: 'hidden', 
            position: 'relative',
            display: 'block'
          }}
        >
          <motion.span
            className="h1 gradient-text"
            initial={{ y: "100%" }}
            animate={isVisible ? { y: 0 } : { y: "100%" }}
            transition={{ 
              duration: 1.2, 
              delay: 0.2 + (lineIndex * 0.15), 
              ease: [0.83, 0, 0.17, 1],
            }}
            style={{ 
              display: 'inline-block',
              position: 'relative',
              zIndex: 1,
              fontSize: '3.5rem',
              lineHeight: 1.1
            }}
          >
            {line}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

// ===============================================
// ANIMATED SUBTITLE - ANIMAȚIE
// ===============================================
// ===============================================
// ANIMATED SUBTITLE - ANIMAȚIE CU CLIP PROTECTAT
// ===============================================
const AnimatedSubtitle = ({ subtitle }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="subtitle-wrapper"
      style={{ 
        overflow: 'hidden', 
        marginTop: '1rem',
        position: 'relative',
        display: 'block',
        // Adaugă o bordura invizibilă pentru a forța clip-ul
        border: '1px solid transparent'
      }}
    >
      <motion.div
        className="subtitle-container"
        initial={{ y: "120%" }} // Puțin mai mult pentru siguranță
        animate={isVisible ? { y: 0 } : { y: "120%" }}
        transition={{ 
          duration: 1.2, 
          delay: 0.8, 
          ease: [0.83, 0, 0.17, 1] 
        }}
        style={{ 
          position: 'relative',
          display: 'inline-block',
          willChange: 'transform',
          // Asigură-te că textul nu depășește containerul
          width: '100%'
        }}
      >
        <p className="subtitle">{subtitle}</p>
      </motion.div>
    </div>
  );
};

// ===============================================
// FUNCTIONS FOR ARTICLE DATA
// ===============================================
const getArticleImages = (id) => {
  const images = {
    1: [
      { src: "/assets/services4.png", alt: "Design digital al zâmbetului" },
      { src: "/assets/patient3.jfif", alt: "Fațete ceramice premium" },
      { src: "/assets/happy-patient2.jpg", alt: "Rezultat final estetică dentară" },
      { src: "/assets/salon2.jfif", alt: "Cabinet stomatologie estetică" }
    ],
    2: [
      { src: "/assets/salon2.jfif", alt: "Cabinet modern albire dentară" },
      { src: "/assets/patient.avif", alt: "Pacient zâmbind după albire" },
      { src: "/assets/dental_patient.avif", alt: "Sistem ZOOM! profesional" },
      { src: "/assets/happy-patient2.jpg", alt: "Rezultat albire profesională" }
    ],
    3: [
      { src: "/assets/salon1.jfif", alt: "Tehnologie implantologie dentară" },
      { src: "/assets/services4.png", alt: "Implanturi Straumann și Megagen" },
      { src: "/assets/patient3.jfif", alt: "Rezultat implant dentar" },
      { src: "/assets/patient.avif", alt: "Pacient după implant" }
    ],
    4: [
      { src: "/assets/happy-patient2.jpg", alt: "Fațete E-max aplicare" },
      { src: "/assets/patient.avif", alt: "Transformare completă cu fațete" },
      { src: "/assets/salon2.jfif", alt: "Cabinet estetică dentară" },
      { src: "/assets/services4.png", alt: "Fațete ceramice premium" }
    ],
    5: [
      { src: "/assets/services4.png", alt: "Gutiere Invisalign transparente" },
      { src: "/assets/patient3.jfif", alt: "Tratament ortodontic invizibil" },
      { src: "/assets/dental_patient.avif", alt: "Rezultat Invisalign final" },
      { src: "/assets/salon1.jfif", alt: "Cabinet ortodonție modernă" }
    ],
    6: [
      { src: "/assets/salon1.jfif", alt: "Laser dentar Waterlase" },
      { src: "/assets/patient.avif", alt: "Tratament parodontită" },
      { src: "/assets/happy-patient2.jpg", alt: "Gingii sănătoase după tratament" },
      { src: "/assets/services4.png", alt: "Tehnologie laser dentară" }
    ],
    7: [
      { src: "/assets/dental_patient.avif", alt: "Copil periaj preventiv" },
      { src: "/assets/salon2.jfif", alt: "Cabinet prevenție dentară" },
      { src: "/assets/patient3.jfif", alt: "Control dentar regulat" },
      { src: "/assets/happy-patient2.jpg", alt: "Familie la dentist" }
    ],
    8: [
      { src: "/assets/services4.png", alt: "Radiografie digitală panoramică" },
      { src: "/assets/salon1.jfif", alt: "CBCT 3D tehnologie" },
      { src: "/assets/patient.avif", alt: "Diagnostic precis radiologie" },
      { src: "/assets/dental_patient.avif", alt: "Echipament radiologie modernă" }
    ],
    9: [
      { src: "/assets/happy-patient2.jpg", alt: "Copil fericit la dentist" },
      { src: "/assets/salon2.jfif", alt: "Cabinet pedodonție modern" },
      { src: "/assets/patient3.jfif", alt: "Tratament preventiv copii" },
      { src: "/assets/patient.avif", alt: "Stomatologie pediatrică" }
    ],
    10: [
      { src: "/assets/patient.avif", alt: "Coroană zirconiu montare" },
      { src: "/assets/services4.png", alt: "Laborator CAD-CAM" },
      { src: "/assets/dental_patient.avif", alt: "Rezultat coroană ceramică" },
      { src: "/assets/salon1.jfif", alt: "Tehnologie protetică dentară" }
    ],
    11: [
      { src: "/assets/salon1.jfif", alt: "Mediu relaxant cabinet" },
      { src: "/assets/happy-patient2.jpg", alt: "Pacient fără frică dentist" },
      { src: "/assets/patient3.jfif", alt: "Anestezie modernă nedureroasă" },
      { src: "/assets/services4.png", alt: "Tehnologie confort pacient" }
    ],
    12: [
      { src: "/assets/services4.png", alt: "Scaner intraoral 3Shape" },
      { src: "/assets/salon2.jfif", alt: "Tehnologie digitală avansată" },
      { src: "/assets/patient.avif", alt: "Design CAD-CAM precis" },
      { src: "/assets/dental_patient.avif", alt: "Stomatologie digitală" }
    ]
  };

  return images[id] || [
    { src: "/assets/patient.avif", alt: "Pacient zâmbind" },
    { src: "/assets/happy-patient2.jpg", alt: "Rezultat tratament" },
    { src: "/assets/salon2.jfif", alt: "Cabinet modern" },
    { src: "/assets/services4.png", alt: "Tehnologie avansată" }
  ];
};

// ===============================================
// ARTICLE CONTENT COMPONENTS - FIXED
// ===============================================

// Component for article date
const ArticleDate = ({ date }) => (
  <AnimatedText delay={0}>
    <p className="article-date">{date}</p>
  </AnimatedText>
);

// Component for intro text
const ArticleIntro = ({ text }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <AnimatedParagraph delay={0.1}>
      {text}
    </AnimatedParagraph>
  </div>
);

// Component for article section (heading + paragraph)
const ArticleSection = ({ title, content, delay = 0 }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <AnimatedHeading level={2} delay={delay}>
      {title}
    </AnimatedHeading>
    <div style={{ marginTop: '1rem' }}>
      <AnimatedParagraph delay={delay + 0.15}>
        {content}
      </AnimatedParagraph>
    </div>
  </div>
);

// ===============================================
// ANIMATED IMAGE ROWS - FIXED
// ===============================================
const AnimatedImageRow = ({ images, speed, className }) => {
  return (
    <div className={`article-images-row ${className}`}>
      {images.map((img, index) => (
        <ParallaxImage 
          key={index} 
          src={img.src} 
          alt={img.alt} 
          speed={speed}
        />
      ))}
    </div>
  );
};

// ===============================================
// MAIN PAGE COMPONENT
// ===============================================
const ArticlePage = () => {
  const params = useParams();
  const slug = params.slug;
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="section-hero" style={{ padding: "150px 20px", textAlign: "center" }}>
          <h1>Articol negăsit</h1>
          <Link href="/articole" className="back-link">
            ← Înapoi la toate articolele
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const articleImages = getArticleImages(article.id);
  const firstRowImages = articleImages.slice(0, 2);
  const secondRowImages = articleImages.slice(2, 4);

  // Get article sections for ALL articles
  const getArticleSections = (id) => {
    const sections = {
      1: {
        date: "10 Ianuarie 2025",
        intro: "Stomatologia estetică a devenit în 2025 cea mai căutată ramură a medicinei dentare, iar pacienții nu mai acceptă compromisuri când vine vorba de zâmbet. La  Dental Baia Mare combinăm cele mai avansate tehnologii digitale cu experiența medicilor specialiști pentru a oferi transformări complete: fațete ceramice, coroane integral ceramice, albire profesională și implanturi premium – toate personalizate 100% după anatomia și dorințele fiecărui pacient.",
        sections: [
          {
            title: "Evaluarea inițială cu tehnologie digitală 3D",
            content: "Primul pas în orice tratament estetic este consultația complexă cu scaner intraoral 3Shape TRIOS, cameră foto profesională și analiză facială digitală. Aceste instrumente ne permit să vedem în detaliu structura dinților, ocluzia, proporțiile faciale și armonia generală a zâmbetului. Pacientul primește în aceeași ședință simularea exactă a rezultatului final pe ecran – o metodă care elimină orice surpriză și oferă încredere totală în tratamentul ales."
          },
          {
            title: "Fațetele ceramice E-max și zirconiu – perfecțiunea discretă",
            content: "Fațetele din ceramică presată E-max sau zirconiu multilayer reprezintă soluția premium pentru corectarea formei, culorii și micilor defecte de aliniere ale dinților frontali. Grosimea este de doar 0.3–0.7 mm, prepararea este minim invazivă, iar rezultatul este un zâmbet natural, strălucitor, complet rezistent la pete de cafea, vin sau tutun. Durata de viață depășește 15–20 ani cu o igienă corectă și controale periodice."
          },
          {
            title: "Coroanele integral ceramice – reconstrucție completă și naturală",
            content: "Când dinții sunt devitalizați, fracturați sau grav distruși, coroanele integral ceramice (fără metal) pe dinți naturali sau pe implanturi oferă protecție totală și estetică perfectă. Acestea reproduc fidel transluciditatea, nuanța și anatomia dinților naturali, fiind complet imposibil de diferențiat chiar și de aproape. La Dental folosim exclusiv materiale premium și tehnologie CAD-CAM pentru precizie maximă și rezultate pe viață."
          },
          {
            title: "Albirea profesională ZOOM! – rezultate spectaculoase în doar 60 de minute",
            content: "Sistemul ZOOM! Philips rămâne liderul mondial în albire dentară profesională, oferind îmbunătățiri de 6–8 nuanțe într-o singură ședință, fără sensibilitate și fără afectarea smalțului. Gelul activator combinat cu lampa LED pătrunde controlat în structura dintelui, eliminând petele profunde acumulate de-a lungul anilor. Rezultatele se mențin 2–3 ani cu o igienă riguroasă și respectarea dietei albe în primele 48 de ore după tratament."
          }
        ]
      },
      2: {
        date: "15 Februarie 2025",
        intro: "Albirea profesională a dinților este în 2025 cea mai rapidă și eficientă metodă de a obține un zâmbet strălucitor, fără a compromise sănătatea smalțului. Tehnologiile moderne au eliminat complet riscurile de sensibilitate, iar rezultatele sunt vizibile imediat și perfect uniforme. La Dental folosim exclusiv sisteme premium validate clinic de mii de pacienți mulțumiți.",
        sections: [
          {
            title: "Sistemul ZOOM! Philips – standardul de aur în albire dentară",
            content: "Lampa ZOOM! WhiteSpeed utilizează lumină LED albastră de ultimă generație care activează gelul de peroxid de hidrogen în concentrație optimă. Acesta pătrunde controlat în smalț și dentină, eliminând petele profunde cauzate de cafea, tutun, vin roșu, ceai negru sau îmbătrânire naturală. Spre deosebire de metodele de acasă, rezultatele sunt instantanee, uniforme și durează ani de zile cu întreținere corectă."
          },
          {
            title: "Când este recomandată și când trebuie evitată albirea profesională",
            content: "Tratamentul este ideal pentru dinții naturali cu colorații externe sau decolorare în timp cauzată de vârstă sau stil de viață. Nu are efect asupra fațetelor, coroanelor ceramice sau obturațiilor albe. Nu se recomandă în caz de carii netratate, retracții gingivale severe, sensibilitate dentară accentuată sau sarcină. Consultația prealabilă cu medicul stomatolog este obligatorie pentru a stabili eligibilitatea și a evita orice complicație."
          },
          {
            title: "Cum prelungești strălucirea zâmbetului alb timp de ani",
            content: "În primele 48 de ore după tratament se respectă strict „dieta albă\": se evită cafeaua, ceaiul negru, vinul roșu, sosurile, fructele de pădure și tutunul. Ulterior, folosirea unei paste de dinți specială pentru albire, periuța electrică și detartrajul profesional la fiecare 6 luni mențin rezultatul 2–3 ani. Kit-ul de întreținere acasă oferit de clinică completează perfect tratamentul profesional."
          }
        ]
      },
      3: {
        date: "8 Martie 2025",
        intro: "Implanturile dentare reprezintă în 2025 singura soluție completă și definitivă pentru înlocuirea dinților lipsă, restaurând atât rădăcina, cât și coroana cu funcționalitate și estetică identică dinților naturali. Datorită tehnologiei digitale și materialelor premium, procedura a devenit rapidă, predictibilă și complet nedureroasă pentru pacient.",
        sections: [
          {
            title: "Implanturi premium Straumann și Megagen – calitate elvețiană și coreeană",
            content: "Lucrăm exclusiv cu implanturi de top mondial: Straumann (Elveția) și Megagen (Coreea), lideri absoluți cu rată de succes peste 99,5% pe termen lung. Acestea sunt realizate din titan de grad medical pur sau zirconiu, materiale 100% biocompatibile care nu provoacă reacții alergice și se integrează perfect în osul maxilar prin osteointegrare completă."
          },
          {
            title: "Soluții rapide All-on-4 și All-on-6 – dinți ficși în 24 de ore",
            content: "Pentru pacienții cu edentație totală sau parțială extinsă, tehnicile All-on-4 și All-on-6 permit fixarea unei proteze complete pe doar 4 sau 6 implanturi strategice. Pacienții pleacă din cabinet în aceeași zi cu dinți provizorii ficși, complet funcționali, iar lucrarea definitivă din zirconiu/ceramică se montează după 3–6 luni de vindecare completă."
          },
          {
            title: "Cât durează și cât costă un implant dentar complet în 2025",
            content: "Tratamentul complet (implant + bont protetic + coroană individuală zirconiu/ceramică) durează între 3 și 6 luni, în funcție de calitatea osului și necesitatea adiției osoase. Prețul variază între 650 și 1300 euro per dinte, în funcție de marcă, complexitate și tipul coroanei alese. La Dental oferim planuri de tratament detaliate, simulare 3D și posibilitatea de plată în rate."
          },
          {
            title: "Îngrijirea implanturilor – la fel ca dinții naturali",
            content: "Implanturile se îngrijesc exact ca dinții naturali: periaj de două ori pe zi, ață dentară specială sau duș bucal, controale și detartraje la fiecare 6 luni. Cu o igienă riguroasă, implanturile premium au garanție pe viață și oferă o calitate a vieții identică cu dinții naturali."
          }
        ]
      },
      4: {
        date: "23 Aprilie 2025",
        intro: "Fațetele dentare sunt în 2025 cea mai populară soluție estetică pentru un zâmbet perfect, corectând instantaneu forma, culoarea și micile defecte de aliniere. Pacienții aleg între fațete ceramice (E-max, zirconiu) și fațete din compozit – fiecare cu avantaje clare în funcție de buget, durabilitate și complexitatea cazului.",
        sections: [
          {
            title: "Fațete ceramice E-max – standardul Hollywood",
            content: "Realizate din ceramică presată litiu-disilicat, fațetele E-max oferă transluciditate identică cu smalțul natural și rezistență excepțională la pete și fracturi. Grosimea este de doar 0.3–0.6 mm, prepararea dintelui este minim invazivă, iar rezultatul este un zâmbet complet natural, imposibil de diferențiat. Durata de viață depășește 15–20 ani cu igienă corectă."
          },
          {
            title: "Fațete din compozit (bonding direct)",
            content: "Se realizează direct în cabinet într-o singură ședință, fără laborator extern și fără amprente clasice. Sunt complet reversibile, implică preparare minimă sau inexistentă și sunt ideale pentru corecturi minore, bugete reduse sau pacienți tineri care vor să testeze un zâmbet nou înainte de fațete ceramice definitive."
          },
          {
            title: "Cum alegi varianta potrivită pentru tine",
            content: "Fațetele ceramice sunt recomandate pentru schimbări majore de formă și culoare, când vrei rezultate pe viață și rezistență maximă la pete. Fațetele din compozit sunt perfecte pentru corecturi rapide, reversibile și bugete mai mici. Medicul specialist în estetică dentară îți va recomanda soluția optimă după analiza digitală completă și simularea zâmbetului final."
          },
          {
            title: "Îngrijirea fațetelor – simplu și eficient",
            content: "Fațetele se îngrijesc la fel ca dinții naturali: periaj de două ori pe zi, ață dentară, controale la 6 luni. Evitarea obiceiurilor vicioase (roaderea unghiilor, deschidere sticle cu dinții) prelungește durata de viață. Fațetele ceramice sunt complet rezistente la cafea, vin roșu și tutun."
          }
        ]
      },
      5: {
        date: "5 Mai 2025",
        intro: "Invisalign a revoluționat complet ortodonția în 2025, oferind aliniere perfectă a dinților fără brackeți metalici, fire sau durere – 100% invizibil și confortabil. Peste 15 milioane de oameni din toată lumea au ales acest sistem cu rezultate spectaculoase și predictibile.",
        sections: [
          {
            title: "Cum funcționează tratamentul Invisalign",
            content: "Se realizează un scan digital 3D al arcadelor, iar pe baza acestuia se creează un plan de tratament virtual detaliat. Pacientul primește un set de gutiere transparente (alignere) care se schimbă la fiecare 7–14 zile. Fiecare gutieră mută dinții cu 0.25 mm până la poziția finală perfectă, monitorizată prin aplicația MyInvisalign."
          },
          {
            title: "Avantajele majore față de aparatul dentar clasic",
            content: "Gutierele sunt practic invizibile, se scot la masă și periaj, nu există restricții alimentare și nu provoacă leziuni la nivelul gingiilor sau obrajilor. Controalele sunt mult mai rare (o dată la 6–8 săptămâni), durata tratamentului este similară sau mai scurtă, iar igiena orală este mult mai ușoară decât cu brackeții tradiționali."
          },
          {
            title: "Cine poate beneficia de Invisalign și durata tratamentului",
            content: "Sistemul tratează majoritatea malocluziilor: dinți strâmbi, spații, ocluzie încrucișată, suprapunere, înghesuiri moderate. Durata variază între 6 și 18 luni, în funcție de complexitate. Singurele limitări sunt cazurile foarte severe, care necesită încă aparat fix. Consultația cu specialistul ortodont certifică eligibilitatea."
          },
          {
            title: "Rezultate și retenție pe termen lung",
            content: "La finalul tratamentului se poartă gutiere de retenție noaptea pentru a menține rezultatul pe viață. Pacienții observă îmbunătățiri vizibile încă din prima lună, iar zâmbetul final este perfect aliniat, funcțional și estetic."
          }
        ]
      },
      6: {
        date: "19 Iunie 2025",
        intro: "Parodontita rămâne principala cauză de pierdere a dinților la adulții peste 35 de ani, afectând peste 80% din populație într-o formă sau alta. Este o boala inflamatorie cronică provocată de bacteriile din placa dentară, care distruge treptat osul și țesuturile de susținere ale dinților.",
        sections: [
          {
            title: "Simptomele care trebuie să te alerteze imediat",
            content: "Sângerările gingivale la periaj, gingiile retrase care fac dinții să pară mai lungi, mobilitatea dentară, respirația neplăcută persistentă, dureri la mestecat și chiar abcese gingivale sunt semne clare de parodontită. Depistată în stadiu incipient, boala poate fi oprită complet și țesuturile se pot regenera parțial."
          },
          {
            title: "Tratamentul modern cu laser dentar Waterlase",
            content: "La Dental folosim laserul Waterlase iPlus pentru curățarea profundă a pungilor parodontale fără bisturiu și fără suturi. Acesta elimină bacteriile, reduce inflamația și stimulează regenerarea osului și gingiei. Tratamentul este complet nedureros, vindecarea este rapidă, iar rezultatele sunt vizibile încă de la prima ședință."
          },
          {
            title: "Prevenția parodontitei – obiceiuri zilnice simple",
            content: "Igiena riguroasă acasă cu periuță electrică, ață dentară și duș bucal, controale și detartraje la fiecare 6 luni, renunțarea la fumat și controlul diabetului previn evoluția bolii. Un stil de viață sănătos și tratamentul precoce al gingivitei sunt cheia succesului pe termen lung."
          },
          {
            title: "Rezultatele tratamentului pe termen lung",
            content: "Cu tratament corect și igienă riguroasă, dinții mobili se stabilizează, pungile parodontale se reduc semnificativ, iar osul se regenerează parțial. Pacienții își păstrează dinții naturali toată viața."
          }
        ]
      },
      7: {
        date: "28 Iulie 2025",
        intro: "Prevenția dentară este în 2025 cea mai ieftină și eficientă metodă de a-ți păstra dinții sănătoși toată viața. O rutină corectă acasă și controale regulate la dentist previn peste 90% din problemele stomatologice, economisind timp și bani pe termen lung.",
        sections: [
          {
            title: "Rutina zilnică obligatorie pentru adulți",
            content: "Periajul de 2 minute de două ori pe zi cu periuță electrică și pastă cu 1450 ppm fluor, folosirea aței dentare în fiecare seară, apa de gură cu fluor și înlocuirea capetelor de periuță la 3 luni sunt pașii esențiali. Tehnica corectă de periaj (unghi de 45°), periuțele interdentare și dușul bucal completează rutina perfectă."
          },
          {
            title: "Prevenția specială pentru copii și adolescenți",
            content: "Sigilările dentare preventive pe molarii permanenți, fluorizările profesionale, pasta cu concentrație corectă de fluor și periajul supravegheat până la 10 ani reduc riscul de carii cu peste 80%. Prima vizită la dentist se face la 1 an sau la apariția primului dinte pentru acomodare și educație."
          },
          {
            title: "Controalele și detartrajul profesional – obligatorii la 6 luni",
            content: "Vizitele regulate la dentist pentru control și detartraj ultrasonic + airflow elimină tartrul și placa bacteriană pe care periajul acasă nu le poate îndepărta complet. Aceste proceduri simple, nedureroase, previn cariile, gingivita și parodontita, menținând zâmbetul sănătos și strălucitor."
          },
          {
            title: "Alimentația și stilul de viață – factori esențiali",
            content: "Reducerea consumului de dulciuri și băuturi acidulate, mestecatul gumei fără zahăr după masă, hidratarea corectă și renunțarea la fumat contribuie semnificativ la sănătatea orală. Prevenția începe în farfurie și continuă cu obiceiurile zilnice corecte."
          }
        ]
      },
      8: {
        date: "14 August 2025",
        intro: "Radiografiile digitale sunt în 2025 instrumentul esențial pentru un diagnostic precis și tratamente corecte, cu doză de radiații minimă – echivalentul a doar 2–3 zile de radiații naturale. Tehnologia modernă oferă imagini clare, instantanee și detaliate.",
        sections: [
          {
            title: "Tipuri de radiografii dentare digitale folosite",
            content: "Radiografia retroalveolară este folosită pentru un dinte individual și problemele radiculaire. Radiografia panoramică oferă imaginea completă a arcadelor, sinusurilor și articulațiilor. CBCT-ul 3D este standardul de aur pentru planificarea implanturilor, chirurgie complexă și diagnostic avansat."
          },
          {
            title: "Siguranță și confort maxim pentru pacient",
            content: "Tehnologia digitală reduce expunerea la radiații cu până la 90% față de vechile filme radiologice. Imaginile sunt instantanee, de calitate superioară și pot fi mărite sau procesate pentru analiză detaliată. Nu este necesară nicio pregătire specială, iar procedura durează doar câteva secunde."
          },
          {
            title: "Când este obligatorie radiografia dentară",
            content: "La prima vizită în clinică, înainte de implanturi, extracții complexe, tratamente de canal, ortodonție sau când există durere fără cauză vizibilă clinic. Radiografiile periodice ajută la depistarea timpurie a cariilor interdentare, infecțiilor ascunse sau resorbțiilor osoase."
          },
          {
            title: "Interpretarea și planificarea tratamentului",
            content: "Imaginile digitale sunt analizate imediat pe ecran împreună cu pacientul, care înțelege exact problema și soluțiile propuse. Planificarea tratamentului devine precisă, predictibilă și complet transparentă."
          }
        ]
      },
      9: {
        date: "30 Septembrie 2025",
        intro: "Stomatologia pediatrică modernă nu mai are nimic în comun cu experiențele traumatizante din trecut. La Dental transformăm complet vizita la dentist pentru copii într-o experiență plăcută, relaxantă și chiar distractivă. Scopul nostru este să creăm amintiri pozitive, astfel încât cei mici să vină cu drag la controale toată viața.",
        sections: [
          {
            title: "Prima vizită la dentist – începând de la 1 an sau primul dinte",
            content: "Recomandăm prima vizită imediat după apariția primului dinte sau cel târziu la vârsta de 1 an, chiar dacă nu există nicio problemă. Scopul este doar acomodarea: copilul urcă în unitul dentar, se joacă cu instrumentele, primește o periuță și o diplomă cadou. Nu se face absolut niciun tratament invaziv la prima întâlnire – doar zâmbete și joacă."
          },
          {
            title: "Tehnici speciale care fac copiii să iubească dentistul",
            content: "Folosim anestezie cu gel aromat (căpșuni, bubble-gum), obturații colorate (roz, albastru, verde, galben), desene animate și personajele preferate proiectate pe tavan, premii și stickere după fiecare vizită. Explicațiile se fac pe înțelesul copilului cu povești și jocuri, iar părinții stau alături pe tot parcursul tratamentului pentru siguranță maximă."
          },
          {
            title: "Prevenția dentară la copii – investiția în sănătatea pe viață",
            content: "Sigilările dentare preventive pe molarii permanenți, fluorizările profesionale bimestriale, periajul supravegheat până la 8–10 ani și pasta cu concentrație corectă de fluor reduc riscul de carii cu peste 80%. Un copil care nu asociază dentistul cu frica sau durerea va avea dinți perfect sănătoși la maturitate."
          },
          {
            title: "Rolurile părinților în succesul tratamentelor pedodontice",
            content: "Părinții joacă un rol esențial: exemplul personal (periaj împreună), alimentația echilibrată (reducerea dulciurilor și băuturilor acidulate), programarea controalelor la fiecare 4–6 luni și încurajarea pozitivă. Copiii imită comportamentul părinților – dacă tu mergi cu drag la dentist, și copilul tău va face la fel."
          }
        ]
      },
      10: {
        date: "22 Octombrie 2025",
        intro: "Coroanele integral ceramice oferă în 2025 cea mai naturală și rezistentă soluție pentru dinții devitalizați, fracturați sau grav distruși. Aspectul este identic cu dinții naturali, iar durabilitatea depășește 20 de ani cu o igienă corectă.",
        sections: [
          {
            title: "Materiale premium folosite la Dental",
            content: "Zirconiul multilayer și ceramica E-max sunt materialele de top folosite exclusiv în clinică. Acestea reproduc perfect transluciditatea, nuanța și anatomia dinților naturali, fiind complet imposibil de diferențiat chiar și de aproape. Nu există linie neagră la gingie ca la coroanele metalo-ceramice clasice."
          },
          {
            title: "Procedura pas cu pas – doar 2–3 vizite",
            content: "Prepararea minim invazivă a dintelui, amprentare digitală cu scaner intraoral (fără pastă neplăcută), design CAD-CAM și frezarea coroanei în laboratorul propriu. Montarea finală se face în 2–3 vizite, cu rezultate perfecte, estetice și funcționale pe viață."
          },
          {
            title: "Avantajele coroanelor integral ceramice",
            content: "Biocompatibilitate excelentă, rezistență mare la forțe (peste 1200 MPa), estetică premium, fără alergii la metale și fără modificare de gust. Ideale pentru dinții frontali și laterali, atât pe dinți naturali, cât și pe implanturi."
          },
          {
            title: "Îngrijirea și durata de viață",
            content: "Coroanele ceramice se îngrijesc la fel ca dinții naturali: periaj, ață dentară, controale la 6 luni. Cu igienă riguroasă și fără obiceiuri vicioase, durata de viață este practic nelimitată."
          }
        ]
      },
      11: {
        date: "17 Noiembrie 2025",
        intro: "Frica de dentist este în 2025 doar un mit depășit. Tehnologia și tehnicile moderne au eliminat aproape complet durerea din stomatologie, iar tratamentele se fac în confort total, similar unei vizite la spa.",
        sections: [
          {
            title: "Anestezia modernă – zero durere, zero stres",
            content: "Folosim anestezie computerizată The Wand și gel anestezic aromat pentru injecție complet nedureroasă. Sedarea conștientă cu protoxid de azot (gaz ilariant) este disponibilă pentru pacienții anxioși. Majoritatea tratamentelor se fac fără nicio senzație neplăcută, iar pacientul pleacă zâmbind."
          },
          {
            title: "Mituri demontate despre durerea în stomatologie",
            content: "Implantul nu doare mai mult decât o extracție simplă. Albirea profesională nu distruge smalțul și nu provoacă sensibilitate prelungită. Fațetele necesită șlefuire minimă (0.3–0.5 mm). Tratamentul de canal modern cu microscop și tehnici rotative este complet nedureros."
          },
          {
            title: "Confortul pacientului – prioritatea nr.1",
            content: "Cabinetul este gândit ca un spațiu relaxant, cu muzică ambientală, aromaterapie, perne și pături. Personalul este empatic și explică fiecare pas. Peste 95% dintre pacienți spun că tratamentul a fost mult mai ușor și mai plăcut decât se așteptau."
          },
          {
            title: "Tehnologii care elimină durerea complet",
            content: "Laserul dentar, frezarea digitală, microscopul operator, anestezie computerizată și sedarea conștientă fac ca orice procedură să fie complet confortabilă. Pacientul controlează totul și se simte în siguranță pe tot parcursul tratamentului."
          }
        ]
      },
      12: {
        date: "5 Decembrie 2025",
        intro: "Stomatologia digitală este prezentul și viitorul medicinei dentare. La Dental lucrăm 100% digital – de la diagnostic până la lucrarea finală – pentru precizie maximă, timp redus și confort total al pacientului.",
        sections: [
          {
            title: "Tehnologiile digitale de top folosite în clinică",
            content: "Scaner intraoral 3Shape TRIOS (fără pastă neplăcută), design CAD-CAM, frezare digitală în laboratorul propriu, imprimantă 3D pentru modele și gutiere, realitate augmentată pentru simulare zâmbet, CBCT 3D pentru planificare implanturi și microscop operator de ultimă generație."
          },
          {
            title: "Beneficiile stomatologiei digitale pentru pacient",
            content: "Timp redus cu 50%, precizie de 100%, amprente digitale confortabile, simulare zâmbet înainte de tratament, rezultate perfect predictibile și lucrări identice cu planificarea. Pacientul vede exact cum va arăta zâmbetul final înainte de a începe orice procedură."
          },
          {
            title: "Fluxul digital complet pas cu pas",
            content: "Scanare digitală → planificare virtuală → design digital → frezare/imprimare 3D → montare finală. Toate etapele sunt conectate digital, eliminând erorile umane și oferind rezultate estetice și funcționale superioare."
          },
          {
            title: "Viitorul stomatologiei este aici și acum",
            content: "Tehnologia digitală oferă pacienților lucrări perfecte, realizate rapid și cu minim disconfort. Zâmbetul visat devine realitate în doar câteva vizite, cu rezultate garantate și pe viață."
          }
        ]
      }
    };

    return sections[id] || {
      date: "Data articolului",
      intro: "Conținut în curs de redactare...",
      sections: []
    };
  };

  const articleData = getArticleSections(article.id);
  const firstSection = articleData.sections[0] || { title: "", content: "" };
  const secondSection = articleData.sections[1] || { title: "", content: "" };
  const remainingSections = articleData.sections.slice(2);

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="article-hero">
        <div className="section-hero">
          {isPageLoaded && (
            <>
              <AnimatedHeroTitle title={article.title} />
              <AnimatedSubtitle subtitle={article.subtitle || "Sfaturi și noutăți pentru zâmbetul tău perfect"} />
            </>
          )}
        </div>
      </div>

      {/* PRIMUL RÂND DE IMAGINI (după hero) - ANIMAT CU SCALE */}
      <AnimatedImageRow images={firstRowImages} speed={-0.35} className="first-row" />

      {/* CONTENT SECTION - TOATE ELEMENTELE ANIMATE CU useInView */}
      <article className="article-content">
        <div className="article-wrapper">
          {/* Data articolului - animată */}
          <ArticleDate date={articleData.date} />
          
          {/* Introducere - animată */}
          <ArticleIntro text={articleData.intro} />
          
          {/* Prima secțiune cu titlu și paragraf - ambele animate */}
          <ArticleSection 
            title={firstSection.title}
            content={firstSection.content}
            delay={0}
          />

          {/* A doua secțiune cu titlu și paragraf - ambele animate */}
          <ArticleSection 
            title={secondSection.title}
            content={secondSection.content}
            delay={0}
          />
        </div>
      </article>

      {/* AL DOILEA RÂND DE IMAGINI - ANIMAT CU SCALE */}
      <AnimatedImageRow images={secondRowImages} speed={-0.28} className="second-row" />

      {/* RESTUL SECȚIUNILOR - TOATE ANIMATE CU useInView */}
      <article className="article-content">
        <div className="article-wrapper">
          {remainingSections.map((section, index) => (
            <ArticleSection 
              key={index}
              title={section.title}
              content={section.content}
              delay={0}
            />
          ))}
        </div>
      </article>

      {/* BACK TO ARTICLES - ANIMAT */}
      <div className="back-to-articles">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0 }}
        >
          <Link href="/articole" className="back-link">
            <span className="arrow">←</span>
            <span>Înapoi la toate articolele</span>
          </Link>
        </motion.div>
      </div>

      <Footer />
    </>
  );
};

export default ArticlePage;