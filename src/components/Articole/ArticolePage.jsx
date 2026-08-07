// src/Components/Articole/ArticlePage.jsx
'use client'

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { articles } from "./articles/data/articles";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./articlepage.css";

// ===============================================
// PARALLAX IMAGE COMPONENT (exact ca pe e-l.vercel.app)
// ===============================================
const ParallaxImage = ({ src, alt, speed = -0.10 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <div className="article-grid-item" ref={ref}>
      <motion.div className="parallax-image-wrapper" style={{ y, position: 'relative', width: '100%', height: '100%' }}>
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
      </motion.div>
    </div>
  );
};

// ===============================================
// ANIMATED HERO TITLE
// ===============================================
const AnimatedHeroTitle = ({ title }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <h1>
      <motion.div
        className="h1"
        initial={{ top: "7rem" }}
        animate={shouldAnimate ? { top: 0 } : { top: "7rem" }}
        transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay: 0.2 }}
      >
        {title}
      </motion.div>
      <div className="h1-revealer"></div>
    </h1>
  );
};

// ===============================================
// ANIMATED SUBTITLE
// ===============================================
const AnimatedSubtitle = ({ subtitle }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.h3
      initial={{ opacity: 0, y: 50 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay: 0.8 }}
    >
      <span>{subtitle}</span>
    </motion.h3>
  );
};

// ===============================================
// MAIN ARTICLE PAGE COMPONENT
// ===============================================
const ArticlePage = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="section-hero" style={{ padding: "150px 20px", textAlign: "center" }}>
          <h1>Articol negăsit</h1>
        </div>
        <Footer />
      </>
    );
  }

  const articleImages = getArticleImages(article.id);
  const firstRowImages = articleImages.slice(0, 2);
  const secondRowImages = articleImages.slice(2, 4);

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="article-hero">
        <div className="section-hero">
          <AnimatedHeroTitle title={article.title} />
          <AnimatedSubtitle subtitle={article.subtitle || "Sfaturi și noutăți pentru zâmbetul tău perfect"} />
        </div>
      </div>

      {/* PRIMUL RÂND DE IMAGINI (după hero) */}
      <div className="article-images-row first-row">
        {firstRowImages.map((img, index) => (
          <ParallaxImage key={index} src={img.src} alt={img.alt} speed={-0.35} />
        ))}
      </div>

      {/* CONȚINUTUL ARTICOLULUI */}
      <article className="article-content">
        <div className="article-wrapper" dangerouslySetInnerHTML={{ __html: getArticleContent(article.id) }} />
      </article>

      {/* AL DOILEA RÂND DE IMAGINI (după primul paragraf) */}
      <div className="article-images-row second-row">
        {secondRowImages.map((img, index) => (
          <ParallaxImage key={index} src={img.src} alt={img.alt} speed={-0.28} />
        ))}
      </div>

      {/* BACK TO ARTICLES */}
      <div className="back-to-articles">
        <Link to="/articole" className="back-link">
          <span className="arrow">←</span>
          <span>Înapoi la toate articolele</span>
        </Link>
      </div>

      <Footer />
    </>
  );
};

// ===============================================
// IMAGINI PENTRU FIECARE ARTICOL (4 imagini per articol)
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
      { src: "/assets/services4.png", alt: "Implanturi premium internaționale" },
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
      { src: "/assets/services4.png", alt: "Gutiere ortodontice transparente" },
      { src: "/assets/patient3.jfif", alt: "Tratament ortodontic invizibil" },
      { src: "/assets/dental_patient.avif", alt: "Rezultat tratament ortodontic invizibil" },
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
// CONȚINUT ARTICOLE COMPLETE
// ===============================================
const getArticleContent = (id) => {
  const contents = {
    1: `
      <p class="article-date">10 Ianuarie 2025</p>
      <p class="intro-text">
        Stomatologia estetică a devenit în 2025 cea mai căutată ramură a medicinei dentare, iar pacienții nu mai acceptă compromisuri când vine vorba de zâmbet. La Dental Baia Mare combinăm cele mai avansate tehnologii digitale cu experiența medicilor specialiști pentru a oferi transformări complete: fațete ceramice, coroane integral ceramice, albire profesională și implanturi premium – toate personalizate 100% după anatomia și dorințele fiecărui pacient.
      </p>

      <h2>Evaluarea inițială cu tehnologie digitală 3D</h2>
      <p>
        Primul pas în orice tratament estetic este consultația complexă cu scaner intraoral 3Shape TRIOS, cameră foto profesională și analiză facială digitală. Aceste instrumente ne permit să vedem în detaliu structura dinților, ocluzia, proporțiile faciale și armonia generală a zâmbetului. Pacientul primește în aceeași ședință simularea exactă a rezultatului final pe ecran – o metodă care elimină orice surpriză și oferă încredere totală în tratamentul ales.
      </p>

      <h2>Fațetele ceramice E-max și zirconiu – perfecțiunea discretă</h2>
      <p>
        Fațetele din ceramică presată E-max sau zirconiu multilayer reprezintă soluția premium pentru corectarea formei, culorii și micilor defecte de aliniere ale dinților frontali. Grosimea este de doar 0.3–0.7 mm, prepararea este minim invazivă, iar rezultatul este un zâmbet natural, strălucitor, complet rezistent la pete de cafea, vin sau tutun. Durata de viață depășește 15–20 ani cu o igienă corectă și controale periodice.
      </p>

      <h2>Coroanele integral ceramice – reconstrucție completă și naturală</h2>
      <p>
        Când dinții sunt devitalizați, fracturați sau grav distruși, coroanele integral ceramice (fără metal) pe dinți naturali sau pe implanturi oferă protecție totală și estetică perfectă. Acestea reproduc fidel transluciditatea, nuanța și anatomia dinților naturali, fiind complet imposibil de diferențiat chiar și de aproape. La Dental folosim exclusiv materiale premium și tehnologie CAD-CAM pentru precizie maximă și rezultate pe viață.
      </p>

      <h2>Albirea profesională ZOOM! – rezultate spectaculoase în doar 60 de minute</h2>
      <p>
        Sistemul ZOOM! Philips rămâne liderul mondial în albire dentară profesională, oferind îmbunătățiri de 6–8 nuanțe într-o singură ședință, fără sensibilitate și fără afectarea smalțului. Gelul activator combinat cu lampa LED pătrunde controlat în structura dintelui, eliminând petele profunde acumulate de-a lungul anilor. Rezultatele se mențin 2–3 ani cu o igienă riguroasă și respectarea dietei albe în primele 48 de ore după tratament.
      </p>
    `,

    2: `
      <p class="article-date">15 Februarie 2025</p>
      <p class="intro-text">
        Albirea profesională a dinților este în 2025 cea mai rapidă și eficientă metodă de a obține un zâmbet strălucitor, fără a compromite sănătatea smalțului. Tehnologiile moderne au eliminat complet riscurile de sensibilitate, iar rezultatele sunt vizibile imediat și perfect uniforme. La Dental folosim exclusiv sisteme premium validate clinic de mii de pacienți mulțumiți.
      </p>

      <h2>Sistemul ZOOM! Philips – standardul de aur în albire dentară</h2>
      <p>
        Lampa ZOOM! WhiteSpeed utilizează lumină LED albastră de ultimă generație care activează gelul de peroxid de hidrogen în concentrație optimă. Acesta pătrunde controlat în smalț și dentină, eliminând petele profunde cauzate de cafea, tutun, vin roșu, ceai negru sau îmbătrânire naturală. Spre deosebire de metodele de acasă, rezultatele sunt instantanee, uniforme și durează ani de zile cu întreținere corectă.
      </p>

      <h2>Când este recomandată și când trebuie evitată albirea profesională</h2>
      <p>
        Tratamentul este ideal pentru dinții naturali cu colorații externe sau decolorare în timp cauzată de vârstă sau stil de viață. Nu are efect asupra fațetelor, coroanelor ceramice sau obturațiilor albe. Nu se recomandă în caz de carii netratate, retracții gingivale severe, sensibilitate dentară accentuată sau sarcină. Consultația prealabilă cu medicul stomatolog este obligatorie pentru a stabili eligibilitatea și a evita orice complicație.
      </p>

      <h2>Cum prelungești strălucirea zâmbetului alb timp de ani</h2>
      <p>
        În primele 48 de ore după tratament se respectă strict „dieta albă": se evită cafeaua, ceaiul negru, vinul roșu, sosurile, fructele de pădure și tutunul. Ulterior, folosirea unei paste de dinți specială pentru albire, periuța electrică și detartrajul profesional la fiecare 6 luni mențin rezultatul 2–3 ani. Kit-ul de întreținere acasă oferit de clinică completează perfect tratamentul profesional.
      </p>
    `,

    3: `
      <p class="article-date">8 Martie 2025</p>
      <p class="intro-text">
        Implanturile dentare reprezintă în 2025 singura soluție completă și definitivă pentru înlocuirea dinților lipsă, restaurând atât rădăcina, cât și coroana cu funcționalitate și estetică identică dinților naturali. Datorită tehnologiei digitale și materialelor premium, procedura a devenit rapidă, predictibilă și complet nedureroasă pentru pacient.
      </p>

      <h2>Implanturi premium de la producători internaționali – calitate elvețiană și coreeană</h2>
      <p>
        Lucrăm exclusiv cu implanturi de top mondial: producători lideri din Elveția și Coreea, cu rată de succes excelentă clinic dovedită pe termen lung. Acestea sunt realizate din titan de grad medical pur sau zirconiu, materiale 100% biocompatibile care nu provoacă reacții alergice și se integrează perfect în osul maxilar prin osteointegrare completă.
      </p>

      <h2>Soluții rapide All-on-4 și All-on-6 – dinți ficși în 24 de ore</h2>
      <p>
        Pentru pacienții cu edentație totală sau parțială extinsă, tehnicile All-on-4 și All-on-6 permit fixarea unei proteze complete pe doar 4 sau 6 implanturi strategice. Pacienții pleacă din cabinet în aceeași zi cu dinți provizorii ficși, complet funcționali, iar lucrarea definitivă din zirconiu/ceramică se montează după 3–6 luni de vindecare completă.
      </p>

      <h2>Cât durează și cât costă un implant dentar complet în 2025</h2>
      <p>
        Tratamentul complet (implant + bont protetic + coroană individuală zirconiu/ceramică) durează între 3 și 6 luni, în funcție de calitatea osului și necesitatea adiției osoase. Prețul variază între 650 și 1300 euro per dinte, în funcție de marcă, complexitate și tipul coroanei alese. La  Dental oferim planuri de tratament detaliate, simulare 3D și posibilitatea de plată în rate.
      </p>

      <h2>Îngrijirea implanturilor – la fel ca dinții naturali</h2>
      <p>
        Implanturile se îngrijesc exact ca dinții naturali: periaj de două ori pe zi, ață dentară specială sau duș bucal, controale și detartraje la fiecare 6 luni. Cu o igienă riguroasă, implanturile premium oferă durabilitate clinică pe termen lung și o calitate a vieții identică cu dinții naturali.
      </p>
    `,

    4: `
      <p class="article-date">23 Aprilie 2025</p>
      <p class="intro-text">
        Fațetele dentare sunt în 2025 cea mai populară soluție estetică pentru un zâmbet perfect, corectând instantaneu forma, culoarea și micile defecte de aliniere. Pacienții aleg între fațete ceramice (E-max, zirconiu) și fațete din compozit – fiecare cu avantaje clare în funcție de buget, durabilitate și complexitatea cazului.
      </p>

      <h2>Fațete ceramice E-max – standardul Hollywood</h2>
      <p>
        Realizate din ceramică presată litiu-disilicat, fațetele E-max oferă transluciditate identică cu smalțul natural și rezistență excepțională la pete și fracturi. Grosimea este de doar 0.3–0.6 mm, prepararea dintelui este minim invazivă, iar rezultatul este un zâmbet complet natural, imposibil de diferențiat. Durata de viață depășește 15–20 ani cu igienă corectă.
      </p>

      <h2>Fațete din compozit (bonding direct)</h2>
      <p>
        Se realizează direct în cabinet într-o singură ședință, fără laborator extern și fără amprente clasice. Sunt complet reversibile, implică preparare minimă sau inexistentă și sunt ideale pentru corecturi minore, bugete reduse sau pacienți tineri care vor să testeze un zâmbet nou înainte de fațete ceramice definitive.
      </p>

      <h2>Cum alegi varianta potrivită pentru tine</h2>
      <p>
        Fațetele ceramice sunt recomandate pentru schimbări majore de formă și culoare, când vrei rezultate pe viață și rezistență maximă la pete. Fațetele din compozit sunt perfecte pentru corecturi rapide, reversibile și bugete mai mici. Medicul specialist în estetică dentară îți va recomanda soluția optimă după analiza digitală completă și simularea zâmbetului final.
      </p>

      <h2>Îngrijirea fațetelor – simplu și eficient</h2>
      <p>
        Fațetele se îngrijesc la fel ca dinții naturali: periaj de două ori pe zi, ață dentară, controale la 6 luni. Evitarea obiceiurilor vicioase (roaderea unghiilor, deschidere sticle cu dinții) prelungește durata de viață. Fațetele ceramice sunt complet rezistente la cafea, vin roșu și tutun.
      </p>
    `,

    5: `
      <p class="article-date">5 Mai 2025</p>
      <p class="intro-text">
        Ortodonția invizibilă cu alignere transparente a revoluționat complet tratamentul de aliniere în 2025, oferind rezultate perfecte fără brackeți metalici, fire sau durere – 100% discret și confortabil. Peste 15 milioane de oameni din toată lumea au ales acest sistem cu rezultate spectaculoase și predictibile.
      </p>

      <h2>Cum funcționează tratamentul cu alignere invizibile</h2>
      <p>
        Se realizează un scan digital 3D al arcadelor, iar pe baza acestuia se creează un plan de tratament virtual detaliat. Pacientul primește un set de gutiere transparente care se schimbă la fiecare 7–14 zile. Fiecare gutieră mută dinții cu 0.25 mm până la poziția finală perfectă, monitorizată prin aplicația dedicată.
      </p>

      <h2>Avantajele majore față de aparatul dentar clasic</h2>
      <p>
        Gutierele sunt practic invizibile, se scot la masă și periaj, nu există restricții alimentare și nu provoacă leziuni la nivelul gingiilor sau obrajilor. Controalele sunt mult mai rare (o dată la 6–8 săptămâni), durata tratamentului este similară sau mai scurtă, iar igiena orală este mult mai ușoară decât cu brackeții tradiționali.
      </p>

      <h2>Cine poate beneficia de tratamentul cu alignere și durata</h2>
      <p>
        Sistemul tratează majoritatea malocluziilor: dinți strâmbi, spații, ocluzie încrucișată, suprapunere, înghesuiri moderate. Durata variază între 6 și 18 luni, în funcție de complexitate. Singurele limitări sunt cazurile foarte severe, care necesită încă aparat fix. Consultația cu specialistul ortodont certifică eligibilitatea.
      </p>

      <h2>Rezultate și retenție pe termen lung</h2>
      <p>
        La finalul tratamentului se poartă gutiere de retenție noaptea pentru a menține rezultatul pe viață. Pacienții observă îmbunătățiri vizibile încă din prima lună, iar zâmbetul final este perfect aliniat, funcțional și estetic.
      </p>
    `,

    6: `
      <p class="article-date">19 Iunie 2025</p>
      <p class="intro-text">
        Parodontita rămâne principala cauză de pierdere a dinților la adulții peste 35 de ani, afectând peste 80% din populație într-o formă sau alta. Este o boală inflamatorie cronică provocată de bacteriile din placa dentară, care distruge treptat osul și țesuturile de susținere ale dinților.
      </p>

      <h2>Simptomele care trebuie să te alerteze imediat</h2>
      <p>
        Sângerările gingivale la periaj, gingiile retrase care fac dinții să pară mai lungi, mobilitatea dentară, respirația neplăcută persistentă, dureri la mestecat și chiar abcese gingivale sunt semne clare de parodontită. Depistată în stadiu incipient, boala poate fi oprită complet și țesuturile se pot regenera parțial.
      </p>

      <h2>Tratamentul modern cu laser dentar Waterlase</h2>
      <p>
        La Dental folosim laserul Waterlase iPlus pentru curățarea profundă a pungilor parodontale fără bisturiu și fără suturi. Acesta elimină bacteriile, reduce inflamația și stimulează regenerarea osului și gingiei. Tratamentul este complet nedureros, vindecarea este rapidă, iar rezultatele sunt vizibile încă de la prima ședință.
      </p>

      <h2>Prevenția parodontitei – obiceiuri zilnice simple</h2>
      <p>
        Igiena riguroasă acasă cu periuță electrică, ață dentară și duș bucal, controale și detartraje la fiecare 6 luni, renunțarea la fumat și controlul diabetului previn evoluția bolii. Un stil de viață sănătos și tratamentul precoce al gingivitei sunt cheia succesului pe termen lung.
      </p>

      <h2>Rezultatele tratamentului pe termen lung</h2>
      <p>
        Cu tratament corect și igienă riguroasă, dinții mobili se stabilizează, pungile parodontale se reduc semnificativ, iar osul se regenerează parțial. Pacienții își păstrează dinții naturali toată viața.
      </p>
    `,

    7: `
      <p class="article-date">28 Iulie 2025</p>
      <p class="intro-text">
        Prevenția dentară este în 2025 cea mai ieftină și eficientă metodă de a-ți păstra dinții sănătoși toată viața. O rutină corectă acasă și controale regulate la dentist previn peste 90% din problemele stomatologice, economisind timp și bani pe termen lung.
      </p>

      <h2>Rutina zilnică obligatorie pentru adulți</h2>
      <p>
        Periajul de 2 minute de două ori pe zi cu periuță electrică și pastă cu 1450 ppm fluor, folosirea aței dentare în fiecare seară, apa de gură cu fluor și înlocuirea capetelor de periuță la 3 luni sunt pașii esențiali. Tehnica corectă de periaj (unghi de 45°), periuțele interdentare și dușul bucal completează rutina perfectă.
      </p>

      <h2>Prevenția specială pentru copii și adolescenți</h2>
      <p>
        Sigilările dentare preventive pe molarii permanenți, fluorizările profesionale, pasta cu concentrație corectă de fluor și periajul supravegheat până la 10 ani reduc riscul de carii cu peste 80%. Prima vizită la dentist se face la 1 an sau la apariția primului dinte pentru acomodare și educație.
      </p>

      <h2>Controalele și detartrajul profesional – obligatorii la 6 luni</h2>
      <p>
        Vizitele regulate la dentist pentru control și detartraj ultrasonic + airflow elimină tartrul și placa bacteriană pe care periajul acasă nu le poate îndepărta complet. Aceste proceduri simple, nedureroase, previn cariile, gingivita și parodontita, menținând zâmbetul sănătos și strălucitor.
      </p>

      <h2>Alimentația și stilul de viață – factori esențiali</h2>
      <p>
        Reducerea consumului de dulciuri și băuturi acidulate, mestecatul gumei fără zahăr după masă, hidratarea corectă și renunțarea la fumat contribuie semnificativ la sănătatea orală. Prevenția începe în farfurie și continuă cu obiceiurile zilnice corecte.
      </p>
    `,

    8: `
      <p class="article-date">14 August 2025</p>
      <p class="intro-text">
        Radiografiile digitale sunt în 2025 instrumentul esențial pentru un diagnostic precis și tratamente corecte, cu doză de radiații minimă – echivalentul a doar 2–3 zile de radiații naturale. Tehnologia modernă oferă imagini clare, instantanee și detaliate.
      </p>

      <h2>Tipuri de radiografii dentare digitale folosite</h2>
      <p>
        Radiografia retroalveolară este folosită pentru un dinte individual și problemele radiculaire. Radiografia panoramică oferă imaginea completă a arcadelor, sinusurilor și articulațiilor. CBCT-ul 3D este standardul de aur pentru planificarea implanturilor, chirurgie complexă și diagnostic avansat.
      </p>

      <h2>Siguranță și confort maxim pentru pacient</h2>
      <p>
        Tehnologia digitală reduce expunerea la radiații cu până la 90% față de vechile filme radiologice. Imaginile sunt instantanee, de calitate superioară și pot fi mărite sau procesate pentru analiză detaliată. Nu este necesară nicio pregătire specială, iar procedura durează doar câteva secunde.
      </p>

      <h2>Când este obligatorie radiografia dentară</h2>
      <p>
        La prima vizită în clinică, înainte de implanturi, extracții complexe, tratamente de canal, ortodonție sau când există durere fără cauză vizibilă clinic. Radiografiile periodice ajută la depistarea timpurie a cariilor interdentare, infecțiilor ascunse sau resorbțiilor osoase.
      </p>

      <h2>Interpretarea și planificarea tratamentului</h2>
      <p>
        Imaginile digitale sunt analizate imediat pe ecran împreună cu pacientul, care înțelege exact problema și soluțiile propuse. Planificarea tratamentului devine precisă, predictibilă și complet transparentă.
      </p>
    `,

    9: `
      <p class="article-date">30 Septembrie 2025</p>
      <p class="intro-text">
        Stomatologia pediatrică modernă nu mai are nimic în comun cu experiențele traumatizante din trecut. La Dental transformăm complet vizita la dentist pentru copii într-o experiență plăcută, relaxantă și chiar distractivă. Scopul nostru este să creăm amintiri pozitive, astfel încât cei mici să vină cu drag la controale toată viața.
      </p>

      <h2>Prima vizită la dentist – începând de la 1 an sau primul dinte</h2>
      <p>
        Recomandăm prima vizită imediat după apariția primului dinte sau cel târziu la vârsta de 1 an, chiar dacă nu există nicio problemă. Scopul este doar acomodarea: copilul urcă în unitul dentar, se joacă cu instrumentele, primește o periuță și o diplomă cadou. Nu se face absolut niciun tratament invaziv la prima întâlnire – doar zâmbete și joacă.
      </p>

      <h2>Tehnici speciale care fac copiii să iubească dentistul</h2>
      <p>
        Folosim anestezie cu gel aromat (căpșuni, bubble-gum), obturații colorate (roz, albastru, verde, galben), desene animate și personajele preferate proiectate pe tavan, premii și stickere după fiecare vizită. Explicațiile se fac pe înțelesul copilului cu povești și jocuri, iar părinții stau alături pe tot parcursul tratamentului pentru siguranță maximă.
      </p>

      <h2>Prevenția dentară la copii – investiția în sănătatea pe viață</h2>
      <p>
        Sigilările dentare preventive pe molarii permanenți, fluorizările profesionale bimestriale, periajul supravegheat până la 8–10 ani și pasta cu concentrație corectă de fluor reduc riscul de carii cu peste 80%. Un copil care nu asociază dentistul cu frica sau durerea va avea dinți perfect sănătoși la maturitate.
      </p>

      <h2>Rolurile părinților în succesul tratamentelor pedodontice</h2>
      <p>
        Părinții joacă un rol esențial: exemplul personal (periaj împreună), alimentația echilibrată (reducerea dulciurilor și băuturilor acidulate), programarea controalelor la fiecare 4–6 luni și încurajarea pozitivă. Copiii imită comportamentul părinților – dacă tu mergi cu drag la dentist, și copilul tău va face la fel.
      </p>
    `,

    10: `
      <p class="article-date">22 Octombrie 2025</p>
      <p class="intro-text">
        Coroanele integral ceramice oferă în 2025 cea mai naturală și rezistentă soluție pentru dinții devitalizați, fracturați sau grav distruși. Aspectul este identic cu dinții naturali, iar durabilitatea depășește 20 de ani cu o igienă corectă.
      </p>

      <h2>Materiale premium folosite la Dental</h2>
      <p>
        Zirconiul multilayer și ceramica E-max sunt materialele de top folosite exclusiv în clinică. Acestea reproduc perfect transluciditatea, nuanța și anatomia dinților naturali, fiind complet imposibil de diferențiat chiar și de aproape. Nu există linie neagră la gingie ca la coroanele metalo-ceramice clasice.
      </p>

      <h2>Procedura pas cu pas – doar 2–3 vizite</h2>
      <p>
        Prepararea minim invazivă a dintelui, amprentare digitală cu scaner intraoral (fără pastă neplăcută), design CAD-CAM și frezarea coroanei în laboratorul propriu. Montarea finală se face în 2–3 vizite, cu rezultate perfecte, estetice și funcționale pe viață.
      </p>

      <h2>Avantajele coroanelor integral ceramice</h2>
      <p>
        Biocompatibilitate excelentă, rezistență mare la forțe (peste 1200 MPa), estetică premium, fără alergii la metale și fără modificare de gust. Ideale pentru dinții frontali și laterali, atât pe dinți naturali, cât și pe implanturi.
      </p>

      <h2>Îngrijirea și durata de viață</h2>
      <p>
        Coroanele ceramice se îngrijesc la fel ca dinții naturali: periaj, ață dentară, controale la 6 luni. Cu igienă riguroasă și fără obiceiuri vicioase, durata de viață este practic nelimitată.
      </p>
    `,

    11: `
      <p class="article-date">17 Noiembrie 2025</p>
      <p class="intro-text">
        Frica de dentist este în 2025 doar un mit depășit. Tehnologia și tehnicile moderne au eliminat aproape complet durerea din stomatologie, iar tratamentele se fac în confort total, similar unei vizite la spa.
      </p>

      <h2>Anestezia modernă – zero durere, zero stres</h2>
      <p>
        Folosim anestezie computerizată The Wand și gel anestezic aromat pentru injecție complet nedureroasă. Sedarea conștientă cu protoxid de azot (gaz ilariant) este disponibilă pentru pacienții anxioși. Majoritatea tratamentelor se fac fără nicio senzație neplăcută, iar pacientul pleacă zâmbind.
      </p>

      <h2>Mituri demontate despre durerea în stomatologie</h2>
      <p>
        Implantul nu doare mai mult decât o extracție simplă. Albirea profesională nu distruge smalțul și nu provoacă sensibilitate prelungită. Fațetele necesită șlefuire minimă (0.3–0.5 mm). Tratamentul de canal modern cu microscop și tehnici rotative este complet nedureros.
      </p>

      <h2>Confortul pacientului – prioritatea nr.1</h2>
      <p>
        Cabinetul este gândit ca un spațiu relaxant, cu muzică ambientală, aromaterapie, perne și pături. Personalul este empatic și explică fiecare pas. Peste 95% dintre pacienți spun că tratamentul a fost mult mai ușor și mai plăcut decât se așteptau.
      </p>

      <h2>Tehnologii care elimină durerea complet</h2>
      <p>
        Laserul dentar, frezarea digitală, microscopul operator, anestezie computerizată și sedarea conștientă fac ca orice procedură să fie complet confortabilă. Pacientul controlează totul și se simte în siguranță pe tot parcursul tratamentului.
      </p>
    `,

    12: `
      <p class="article-date">5 Decembrie 2025</p>
      <p class="intro-text">
        Stomatologia digitală este prezentul și viitorul medicinei dentare. La Dental lucrăm 100% digital – de la diagnostic până la lucrarea finală – pentru precizie maximă, timp redus și confort total al pacientului.
      </p>

      <h2>Tehnologiile digitale de top folosite în clinică</h2>
      <p>
        Scaner intraoral 3Shape TRIOS (fără pastă neplăcută), design CAD-CAM, frezare digitală în laboratorul propriu, imprimantă 3D pentru modele și gutiere, realitate augmentată pentru simulare zâmbet, CBCT 3D pentru planificare implanturi și microscop operator de ultimă generație.
      </p>

      <h2>Beneficiile stomatologiei digitale pentru pacient</h2>
      <p>
        Timp redus cu 50%, precizie de 100%, amprente digitale confortabile, simulare zâmbet înainte de tratament, rezultate perfect predictibile și lucrări identice cu planificarea. Pacientul vede exact cum va arăta zâmbetul final înainte de a începe orice procedură.
      </p>

      <h2>Fluxul digital complet pas cu pas</h2>
      <p>
        Scanare digitală → planificare virtuală → design digital → frezare/imprimare 3D → montare finală. Toate etapele sunt conectate digital, eliminând erorile umane și oferind rezultate estetice și funcționale superioare.
      </p>

      <h2>Viitorul stomatologiei este aici și acum</h2>
      <p>
        Tehnologia digitală oferă pacienților lucrări perfecte, realizate rapid și cu minim disconfort. Zâmbetul visat devine realitate în doar câteva vizite, cu rezultate garantate și pe viață.
      </p>
    `,
  };

  return contents[id] || "<p>Conținut în curs de redactare...</p>";
};

export default ArticlePage;