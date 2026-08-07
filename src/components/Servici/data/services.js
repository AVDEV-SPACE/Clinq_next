// src/components/Servici/data/services.js
// Conținut SEO pentru paginile individuale de servicii /servicii/[slug]
// Fiecare serviciu are: metadate SEO (title/description/keywords), conținut
// pentru pagină (intro + secțiuni H2), FAQ (pentru rich snippets / FAQPage schema)
// și imagini relevante.

export const services = [
  {
    id: 1,
    slug: "obturatii",
    title: "Obturații Dentare Baia Mare",
    subtitle: "tratamente de carie · reconstrucție dentară",
    heroSubtitle: "Tratamentul modern al cariilor, cu materiale compozit premium și tehnică minim invazivă",
    metaTitle: "Obturații Dentare Baia Mare | Tratament Carii Fără Durere – Deental",
    metaDescription: "Obturații dentare la Deental: compozit fizionomic premium, diagnostic digital al cariilor și anestezie modernă fără durere. Programează-te online în 2 minute.",
    keywords: [
      "obturații dentare Baia Mare",
      "tratament carii Baia Mare",
      "obturație compozit preț",
      "plombe dentare Baia Mare",
      "stomatolog carii Baia Mare",
      "obturație fizionomică",
    ],
    date: "2025-01-15",
    image: "/assets/dinti.jfif",
    excerpt: "Tratăm cariile cu materiale compozit premium, diagnostic digital și anestezie complet nedureroasă.",
    intro:
      "Cariile dentare rămân cea mai frecventă afecțiune stomatologică, dar netratate la timp pot duce la complicații serioase: durere, infecții și pierderea dintelui. La Deental tratăm cariile cu materiale compozit premium, tehnică minim invazivă și diagnostic digital de precizie, obținând obturații estetice, rezistente și complet naturale la vedere.",
    sections: [
      {
        title: "Diagnosticul digital al cariilor – depistare din stadiu incipient",
        content:
          "Folosim radiografie digitală și cameră intraorală de mare rezoluție pentru a depista cariile chiar și în stadiu incipient, inclusiv cele interdentare, invizibile la o simplă examinare vizuală. Cu cât intervenim mai devreme, cu atât tratamentul este mai puțin invaziv, mai rapid și mai accesibil ca preț. Fiecare pacient primește un plan de tratament clar, explicat pas cu pas, înainte de a începe orice procedură.",
      },
      {
        title: "Obturația compozit fizionomică – invizibilă și rezistentă",
        content:
          "Folosim exclusiv materiale compozit de ultimă generație, nanohibride, cu proprietăți fizice apropiate de smalțul natural. Culoarea este aleasă exact după nuanța dintelui tău, astfel încât obturația să fie complet invizibilă. Tehnica de aplicare în straturi succesive (stratificare) asigură rezistență mecanică ridicată și o durată de viață de 7–10 ani cu o igienă orală corectă.",
      },
      {
        title: "Anestezia modernă – tratament complet nedureros",
        content:
          "Folosim anestezie computerizată The Wand și gel anestezic aromat pentru injecția inițială, astfel încât întreaga procedură să fie confortabilă, fără disconfort și fără stresul asociat clasic tratamentelor stomatologice. Majoritatea pacienților nu simt absolut nimic pe durata tratamentului.",
      },
      {
        title: "Cât costă și cât durează o obturație dentară în 2025",
        content:
          "O obturație simplă durează în medie 30–45 de minute și se realizează într-o singură vizită. Prețul variază între 150 și 350 lei, în funcție de mărimea cariei, numărul de suprafețe afectate și complexitatea reconstrucției. Pentru cariile profunde, aproape de nervul dintelui, recomandăm și un control radiologic de control la 6 luni.",
      },
    ],
    faq: [
      {
        q: "Doare o obturație dentară?",
        a: "Nu. Cu anestezia computerizată și gelul anestezic aromat folosite la Deental, procedura este complet nedureroasă — majoritatea pacienților nu simt nimic pe durata tratamentului.",
      },
      {
        q: "Cât timp durează o obturație dentară?",
        a: "O obturație simplă durează 30–45 de minute și se finalizează într-o singură ședință, dinte cu dinte, fără vizite suplimentare.",
      },
      {
        q: "Care este diferența dintre obturația compozit și amalgam?",
        a: "Obturația compozit este fizionomică (culoarea dintelui), aderă chimic la structura dentară și necesită o preparare mai puțin invazivă. Amalgamul, folosit rar astăzi, este vizibil metalic și necesită preparare mai extinsă a dintelui.",
      },
      {
        q: "Cât costă o obturație dentară la Deental?",
        a: "Prețul unei obturații variază între 150 și 350 lei, în funcție de mărimea cariei și numărul de suprafețe dentare afectate. Costul exact se stabilește la consultația inițială.",
      },
    ],
    images: [
      { src: "/assets/dinti.jfif", alt: "Diagnostic carii dentare Baia Mare" },
      { src: "/assets/x-ray.avif", alt: "Radiografie digitală pentru depistarea cariilor" },
      { src: "/assets/patient.avif", alt: "Pacient în timpul tratamentului de obturație" },
      { src: "/assets/salon1.jfif", alt: "Cabinet stomatologic modern Deental" },
    ],
    relatedServices: ["endodontie", "profilaxie"],
    relatedArticles: ["radiografii-dentare-esentiale", "igiena-orala-zilnica-familie"],
  },
  {
    id: 2,
    slug: "estetica-dentara",
    title: "Estetică Dentară Baia Mare",
    subtitle: "fațete · albire · contur gingival",
    heroSubtitle: "Zâmbetul perfect, cu design digital, fațete ceramice și albire profesională",
    metaTitle: "Estetică Dentară Baia Mare | Fațete Ceramice & Albire Profesională – Deental",
    metaDescription: "Estetică dentară la Deental: fațete ceramice E-max, albire profesională ZOOM! și design digital al zâmbetului. Rezultate naturale, garantate. Programează-te online.",
    keywords: [
      "estetică dentară Baia Mare",
      "fațete ceramice Baia Mare",
      "albire dentară Baia Mare",
      "design digital zâmbet",
      "fațete dentare preț",
      "smile design Baia Mare",
    ],
    date: "2025-01-20",
    image: "/assets/services4.webp",
    excerpt: "Fațete ceramice, albire profesională și design digital al zâmbetului, pentru rezultate naturale.",
    intro:
      "Estetica dentară a devenit ramura cea mai căutată a stomatologiei moderne, iar pacienții nu mai acceptă compromisuri când vine vorba de zâmbet. La Deental combinăm tehnologia digitală de ultimă generație cu experiența medicilor specialiști pentru transformări complete: fațete ceramice, albire profesională și design digital al zâmbetului, personalizate 100% după anatomia și dorințele fiecărui pacient.",
    sections: [
      {
        title: "Design digital al zâmbetului (Digital Smile Design)",
        content:
          "Primul pas în orice tratament estetic este consultația complexă cu scaner intraoral 3Shape TRIOS, cameră foto profesională și analiză facială digitală. Aceste instrumente ne permit să vedem în detaliu structura dinților, ocluzia și armonia generală a zâmbetului. Pacientul primește în aceeași ședință simularea exactă a rezultatului final pe ecran, înainte de a decide asupra tratamentului.",
      },
      {
        title: "Fațetele ceramice E-max – perfecțiunea discretă",
        content:
          "Fațetele din ceramică presată E-max reprezintă soluția premium pentru corectarea formei, culorii și micilor defecte de aliniere ale dinților frontali. Grosimea este de doar 0,3–0,6 mm, prepararea dintelui este minim invazivă, iar rezultatul este un zâmbet natural, strălucitor, rezistent la pete de cafea, vin sau tutun. Durata de viață depășește 15–20 de ani cu o igienă corectă.",
      },
      {
        title: "Albirea profesională ZOOM! – rezultate în 60 de minute",
        content:
          "Sistemul ZOOM! Philips rămâne liderul mondial în albire dentară profesională, oferind îmbunătățiri de 6–8 nuanțe într-o singură ședință, fără sensibilitate și fără afectarea smalțului. Rezultatele se mențin 2–3 ani cu o igienă riguroasă și respectarea dietei albe în primele 48 de ore.",
      },
      {
        title: "Contur gingival estetic – simetria perfectă a zâmbetului",
        content:
          "Când linia gingiei este inegală sau prea vizibilă la zâmbet, corectăm conturul gingival cu laser dentar, o procedură minim invazivă, rapidă și fără sângerare. Rezultatul este o proporție ideală între dinți și gingie, esențială pentru un zâmbet armonios.",
      },
    ],
    faq: [
      {
        q: "Cât durează un tratament complet de estetică dentară?",
        a: "În funcție de complexitate, un tratament de fațete ceramice sau albire profesională durează între 1 și 3 vizite, pe parcursul a 2–4 săptămâni, incluzând proiectarea digitală, prepararea și montarea finală.",
      },
      {
        q: "Fațetele ceramice se pătează în timp?",
        a: "Nu. Ceramica E-max este complet rezistentă la pete de cafea, vin roșu sau tutun, spre deosebire de dinții naturali sau fațetele din compozit.",
      },
      {
        q: "Albirea dentară profesională dăunează smalțului?",
        a: "Nu, sistemul ZOOM! folosit la Deental este validat clinic și nu afectează structura smalțului atunci când este aplicat de un medic specialist, respectând protocolul corect.",
      },
      {
        q: "Cât costă fațetele ceramice la Deental?",
        a: "Prețul se stabilește după consultația digitală și simularea zâmbetului, în funcție de numărul de dinți implicați și complexitatea cazului. Contactează-ne pentru o ofertă personalizată.",
      },
    ],
    images: [
      { src: "/assets/services4.webp", alt: "Design digital al zâmbetului Baia Mare" },
      { src: "/assets/patient3.webp", alt: "Fațete ceramice premium E-max" },
      { src: "/assets/happy-patient2.webp", alt: "Rezultat final estetică dentară" },
      { src: "/assets/salon2.webp", alt: "Cabinet stomatologie estetică Deental" },
    ],
    relatedServices: ["tratamente-protetice", "ortodontie"],
    relatedArticles: ["fatete-ceramice-vs-compozit", "albire-dinti-profesionala-romania"],
  },
  {
    id: 3,
    slug: "profilaxie",
    title: "Profilaxie Dentară Baia Mare",
    subtitle: "detartraj · air flow · prevenție",
    heroSubtitle: "Detartraj, air-flow și controale periodice pentru o sănătate orală de durată",
    metaTitle: "Profilaxie Dentară Baia Mare | Detartraj & Air-Flow – Deental",
    metaDescription: "Profilaxie dentară la Deental: detartraj ultrasonic, air-flow, sigilări preventive și controale periodice. Previi cariile și parodontita. Programează-te online.",
    keywords: [
      "profilaxie dentară Baia Mare",
      "detartraj Baia Mare",
      "curățare dentară profesională",
      "air flow dentar preț",
      "control stomatologic Baia Mare",
      "detartraj ultrasonic preț",
    ],
    date: "2025-01-25",
    image: "/assets/salon.webp",
    excerpt: "Detartraj ultrasonic, air-flow și controale periodice — investiția cea mai ieftină pentru dinți sănătoși.",
    intro:
      "Prevenția dentară este cea mai accesibilă și eficientă metodă de a-ți păstra dinții sănătoși toată viața. La Deental, profilaxia profesională — detartraj, air-flow și controale periodice — previne peste 90% din problemele stomatologice, economisind timp, bani și disconfort pe termen lung.",
    sections: [
      {
        title: "Detartrajul ultrasonic – elimină tartrul inaccesibil periajului",
        content:
          "Detartrajul cu ultrasunete elimină tartrul și placa bacteriană acumulate sub linia gingiei, zone pe care periajul zilnic nu le poate curăța complet. Procedura este nedureroasă, durează 20–30 de minute și este recomandată la fiecare 6 luni pentru a preveni gingivita și parodontita.",
      },
      {
        title: "Air-flow – curățare profundă și polish profesional",
        content:
          "Sistemul air-flow folosește un jet de apă, aer și pulbere fină de bicarbonat pentru a îndepărta petele de cafea, ceai, vin roșu sau tutun și placa bacteriană greu accesibilă. Rezultatul este o suprafață dentară netedă, curată și mai puțin predispusă la depuneri viitoare.",
      },
      {
        title: "Sigilările dentare preventive – protecție pentru copii și adolescenți",
        content:
          "Sigilările pe molarii permanenți acoperă șanțurile adânci ale suprafeței masticatorii, unde bacteriile se acumulează cel mai ușor. Procedura este simplă, nedureroasă și reduce riscul de carii cu peste 80% la copii și adolescenți.",
      },
      {
        title: "Controalele periodice – depistare precoce, tratament simplu",
        content:
          "Recomandăm un control stomatologic complet la fiecare 6 luni, incluzând examinare clinică și, atunci când este necesar, radiografie digitală. Depistarea precoce a cariilor sau a problemelor gingivale înseamnă tratamente mai simple, mai rapide și mai ieftine.",
      },
    ],
    faq: [
      {
        q: "Cât de des trebuie făcut detartrajul?",
        a: "Recomandăm detartraj profesional la fiecare 6 luni, sau mai des dacă ai tendință crescută de formare a tartrului sau probleme gingivale.",
      },
      {
        q: "Detartrajul strică smalțul dinților?",
        a: "Nu. Detartrajul ultrasonic profesional elimină doar tartrul depus pe suprafața dintelui, fără să afecteze smalțul natural.",
      },
      {
        q: "Cât costă un detartraj complet cu air-flow?",
        a: "Prețul depinde de cantitatea de tartru și starea generală a dinților. Programează o consultație la Deental pentru o estimare exactă.",
      },
      {
        q: "De la ce vârstă se fac sigilările dentare la copii?",
        a: "Sigilările se recomandă imediat după erupția molarilor permanenți, de obicei între 6 și 12 ani, pentru protecție maximă împotriva cariilor.",
      },
    ],
    images: [
      { src: "/assets/salon.webp", alt: "Cabinet profilaxie dentară Baia Mare" },
      { src: "/assets/patient2.avif", alt: "Detartraj ultrasonic profesional" },
      { src: "/assets/doctor2.jfif", alt: "Medic stomatolog în timpul controlului periodic" },
      { src: "/assets/child-patient.webp", alt: "Sigilare dentară preventivă la copii" },
    ],
    relatedServices: ["obturatii", "chirurgie"],
    relatedArticles: ["igiena-orala-zilnica-familie", "parodontita-simptome-tratament"],
  },
  {
    id: 4,
    slug: "endodontie",
    title: "Endodonție Baia Mare",
    subtitle: "tratamente de canal · microchirurgie",
    heroSubtitle: "Tratamente de canal moderne, cu microscop operator, complet nedureroase",
    metaTitle: "Endodonție Baia Mare | Tratament de Canal Fără Durere – Deental",
    metaDescription: "Tratament de canal (endodonție) la Deental, cu microscop operator și obturație 3D de canal. Procedură nedureroasă, salvăm dintele natural. Programează-te online.",
    keywords: [
      "endodonție Baia Mare",
      "tratament de canal Baia Mare",
      "devitalizare dinte Baia Mare",
      "tratament canal preț",
      "microscop operator dentar",
      "durere dinte tratament canal",
    ],
    date: "2025-02-01",
    image: "/assets/x-ray.avif",
    excerpt: "Tratament de canal cu microscop operator și obturație 3D, pentru salvarea dintelui natural.",
    intro:
      "Endodonția (tratamentul de canal) salvează dinții afectați de carii profunde, infecții sau traumatisme, atunci când nervul dintelui este inflamat sau necrozat. La Deental folosim microscop operator, instrumente rotative de ultimă generație și obturație tridimensională de canal, pentru tratamente precise, rapide și complet nedureroase.",
    sections: [
      {
        title: "Diagnosticul precis cu radiografie digitală și CBCT",
        content:
          "Fiecare tratament de canal începe cu un diagnostic precis: radiografie digitală retroalveolară sau, în cazurile complexe, CBCT 3D pentru a evalua exact numărul, forma și traiectul canalelor radiculare. Această etapă este esențială pentru succesul tratamentului pe termen lung.",
      },
      {
        title: "Tratamentul cu microscop operator – precizie milimetrică",
        content:
          "Microscopul operator ne permite să vizualizăm canalele radiculare la mărire de până la 20 de ori, identificând canale suplimentare, fisuri sau obstrucții invizibile cu ochiul liber. Instrumentele rotative din nichel-titan curăță și modelează canalul rapid, reducând semnificativ durata ședinței.",
      },
      {
        title: "Obturația 3D de canal – etanșeitate completă",
        content:
          "După dezinfecția completă a canalului, acesta este obturat tridimensional cu gutapercă termoplastifiată și ciment biocompatibil, asigurând o etanșare perfectă care previne reinfectarea. Dintele tratat corect poate funcționa normal ani de zile, adesea protejat ulterior cu o coroană integral ceramică.",
      },
      {
        title: "Cât durează și cât costă un tratament de canal",
        content:
          "În funcție de numărul de canale și complexitatea cazului, tratamentul se realizează în 1–2 ședințe a câte 45–90 de minute. Prețul variază între 300 și 700 lei per dinte, în funcție de numărul de canale radiculare tratate.",
      },
    ],
    faq: [
      {
        q: "Doare un tratament de canal?",
        a: "Nu, cu anestezia modernă folosită la Deental, tratamentul de canal este complet nedureros. Disconfortul ușor de după ședință dispare de obicei în 1–2 zile.",
      },
      {
        q: "Se poate salva un dinte cu infecție avansată?",
        a: "În majoritatea cazurilor, da. Tratamentul de canal cu microscop operator elimină infecția și salvează dintele natural, evitând extracția.",
      },
      {
        q: "Ce se întâmplă după tratamentul de canal?",
        a: "Recomandăm de regulă protejarea dintelui cu o coroană integral ceramică, mai ales pentru molari, deoarece dintele devitalizat devine mai fragil în timp.",
      },
      {
        q: "Cât costă un tratament de canal la Deental?",
        a: "Prețul variază între 300 și 700 lei per dinte, în funcție de numărul de canale radiculare. Costul exact se stabilește după radiografia de diagnostic.",
      },
    ],
    images: [
      { src: "/assets/x-ray.avif", alt: "Radiografie digitală tratament de canal" },
      { src: "/assets/dinti.jfif", alt: "Diagnostic endodonție Baia Mare" },
      { src: "/assets/doctor3.jfif", alt: "Medic endodont folosind microscop operator" },
      { src: "/assets/salon4.jfif", alt: "Cabinet endodonție modern Deental" },
    ],
    relatedServices: ["obturatii", "tratamente-protetice"],
    relatedArticles: ["radiografii-dentare-esentiale", "mituri-durere-dentist"],
  },
  {
    id: 5,
    slug: "chirurgie",
    title: "Chirurgie Dentară Baia Mare",
    subtitle: "extracții · rezecție apicală",
    heroSubtitle: "Extracții, chirurgie orală și rezecție apicală, cu recuperare rapidă",
    metaTitle: "Chirurgie Dentară Baia Mare | Extracții Fără Durere – Deental",
    metaDescription: "Chirurgie dentară la Deental: extracții simple și complexe, extracția molarilor de minte, rezecție apicală. Procedură nedureroasă. Programează-te online.",
    keywords: [
      "chirurgie dentară Baia Mare",
      "extracție dinte de minte Baia Mare",
      "rezecție apicală Baia Mare",
      "chirurgie orală preț",
      "extracție dentară nedureroasă",
      "extracție molar Baia Mare",
    ],
    date: "2025-02-05",
    image: "/assets/salon1.jfif",
    excerpt: "Extracții, extracția molarilor de minte și rezecție apicală, cu tehnici moderne și recuperare rapidă.",
    intro:
      "Chirurgia dentară modernă a eliminat aproape complet frica asociată extracțiilor și intervențiilor orale. La Deental realizăm extracții simple și complexe, extracția molarilor de minte incluși și rezecții apicale, cu anestezie eficientă, tehnici minim invazive și protocoale clare de recuperare rapidă.",
    sections: [
      {
        title: "Extracții simple și complexe",
        content:
          "Extracția unui dinte devine necesară atunci când acesta este grav distrus, mobil din cauza parodontitei avansate sau nu mai poate fi salvat printr-un alt tratament. Folosim tehnici minim traumatice, care protejează osul și țesuturile adiacente, pregătind totodată zona pentru un eventual implant dentar viitor.",
      },
      {
        title: "Extracția molarilor de minte incluși",
        content:
          "Molarii de minte inclusi sau parțial erupți pot provoca dureri, infecții sau înghesuiri dentare. Evaluăm poziția exactă cu radiografie panoramică sau CBCT 3D și realizăm extracția chirurgicală cu tehnici moderne, minim invazive, care reduc semnificativ umflarea și disconfortul postoperator.",
      },
      {
        title: "Rezecția apicală – salvarea dintelui în infecții persistente",
        content:
          "Când un tratament de canal nu reușește să elimine complet infecția de la vârful rădăcinii, rezecția apicală îndepărtează chirurgical porțiunea infectată, salvând restul dintelui. Este o alternativă eficientă la extracție, cu o rată ridicată de succes pe termen lung.",
      },
      {
        title: "Recuperarea postoperatorie – protocol clar, disconfort minim",
        content:
          "După orice intervenție chirurgicală primești un protocol clar de îngrijire: comprese reci, alimentație moale în primele 24–48 de ore și, dacă este necesar, tratament antiinflamator. Majoritatea pacienților revin la activitățile normale în 1–3 zile.",
      },
    ],
    faq: [
      {
        q: "Doare o extracție dentară?",
        a: "Nu în timpul procedurii — anestezia locală elimină complet durerea. Un disconfort ușor postoperator este normal și dispare în 1–3 zile cu îngrijirea recomandată.",
      },
      {
        q: "Cât durează recuperarea după extracția unui molar de minte?",
        a: "În medie 3–7 zile pentru revenirea la normal, în funcție de complexitatea extracției. Respectarea recomandărilor postoperatorii accelerează vindecarea.",
      },
      {
        q: "Ce este rezecția apicală și când este necesară?",
        a: "Este o procedură chirurgicală minoră prin care se îndepărtează vârful infectat al rădăcinii unui dinte, atunci când un tratament de canal anterior nu a eliminat complet infecția.",
      },
      {
        q: "Cât costă o extracție dentară la Deental?",
        a: "Prețul variază în funcție de complexitate — o extracție simplă costă mai puțin decât extracția chirurgicală a unui molar de minte inclus. Stabilim costul exact la consultație.",
      },
    ],
    images: [
      { src: "/assets/salon1.jfif", alt: "Cabinet chirurgie dentară Baia Mare" },
      { src: "/assets/doctor.jpg", alt: "Medic chirurg dentar în timpul intervenției" },
      { src: "/assets/patient.avif", alt: "Pacient după extracție dentară" },
      { src: "/assets/cabinet.avif", alt: "Sală de chirurgie orală modernă" },
    ],
    relatedServices: ["endodontie", "profilaxie"],
    relatedArticles: ["mituri-durere-dentist", "implanturi-dentare-bucuresti"],
  },
  {
    id: 6,
    slug: "tratamente-protetice",
    title: "Tratamente Protetice Baia Mare",
    subtitle: "coroane · punți · proteze",
    heroSubtitle: "Coroane, punți și proteze realizate digital, pentru un zâmbet complet și natural",
    metaTitle: "Tratamente Protetice Baia Mare | Coroane, Punți & Proteze – Deental",
    metaDescription: "Tratamente protetice la Deental: coroane integral ceramice, punți dentare și proteze mobile, realizate cu flux digital CAD-CAM. Programează-te online.",
    keywords: [
      "tratamente protetice Baia Mare",
      "coroane dentare Baia Mare",
      "proteze dentare Baia Mare",
      "punte dentară preț",
      "coroană zirconiu Baia Mare",
      "proteze scheletate Baia Mare",
    ],
    date: "2025-02-10",
    image: "/assets/services.png",
    excerpt: "Coroane integral ceramice, punți dentare și proteze mobile, realizate digital pentru precizie maximă.",
    intro:
      "Protetica dentară modernă redă funcționalitatea și estetica dinților lipsă sau grav afectați, cu materiale biocompatibile și flux digital de lucru. La Deental realizăm coroane integral ceramice, punți dentare și proteze mobile sau scheletate, personalizate cu precizie milimetrică prin tehnologie CAD-CAM.",
    sections: [
      {
        title: "Coroane integral ceramice – rezistență și estetică naturală",
        content:
          "Coroanele din zirconiu multilayer sau ceramică E-max reproduc fidel transluciditatea și nuanța dinților naturali, fiind aproape imposibil de diferențiat chiar și de aproape. Sunt indicate pentru dinți devitalizați, fracturați sau grav distruși, atât pe dinți naturali, cât și pe implanturi.",
      },
      {
        title: "Punți dentare – soluție fixă pentru dinții lipsă",
        content:
          "Puntea dentară înlocuiește unul sau mai mulți dinți lipsă, folosind dinții vecini sau implanturile ca stâlpi de sprijin. Este o soluție fixă, stabilă, care redă complet funcția masticatorie și estetica zâmbetului, fără a fi nevoie să fie scoasă pentru curățare, precum protezele mobile.",
      },
      {
        title: "Proteze mobile și scheletate – confort și stabilitate",
        content:
          "Pentru edentații extinse sau totale, protezele scheletate sau acrilice moderne oferă confort, stabilitate crescută și estetică naturală. Cu ajustări digitale precise, protezele actuale nu mai seamănă deloc cu soluțiile din trecut — sunt mai ușoare, mai bine fixate și mai confortabile.",
      },
      {
        title: "Fluxul digital CAD-CAM – precizie de la amprentă la lucrarea finală",
        content:
          "Amprenta digitală cu scaner intraoral elimină pasta neplăcută de amprentare clasică. Designul CAD-CAM și frezarea în laborator propriu asigură o precizie de adaptare superioară, reducând numărul de vizite necesare și timpul total de tratament.",
      },
    ],
    faq: [
      {
        q: "Cât durează o coroană dentară?",
        a: "O coroană integral ceramică realizată digital durează în medie 15–20 de ani, cu o igienă orală corectă și controale periodice la 6 luni.",
      },
      {
        q: "Care e diferența dintre punte și implant dentar?",
        a: "Puntea folosește dinții vecini ca sprijin, în timp ce implantul înlocuiește rădăcina dintelui direct în os, fără a afecta dinții alăturați. Alegerea depinde de starea dinților vecini și preferințele pacientului.",
      },
      {
        q: "Protezele mobile moderne se simt confortabil?",
        a: "Da. Protezele scheletate sau acrilice realizate cu tehnologie digitală actuală sunt mult mai ușoare, mai bine adaptate și mai confortabile decât variantele din trecut.",
      },
      {
        q: "Cât costă o coroană dentară la Deental?",
        a: "Prețul depinde de materialul ales (zirconiu sau E-max) și complexitatea cazului. Îți oferim un plan de tratament detaliat după consultația inițială.",
      },
    ],
    images: [
      { src: "/assets/services.png", alt: "Laborator protetică dentară CAD-CAM" },
      { src: "/assets/patient3.webp", alt: "Coroană dentară integral ceramică" },
      { src: "/assets/salon2.jfif", alt: "Cabinet tratamente protetice Baia Mare" },
      { src: "/assets/marinescu-cabinet.webp", alt: "Cabinet Deental pentru protezare" },
    ],
    relatedServices: ["estetica-dentara", "endodontie"],
    relatedArticles: ["coroane-dentare-ceramice", "stomatologie-digitala-viitor"],
  },
  {
    id: 7,
    slug: "ortodontie",
    title: "Ortodonție Baia Mare",
    subtitle: "aparate dentare · alignere invizibile",
    heroSubtitle: "Aparate dentare fixe și alignere invizibile Invisalign, pentru copii și adulți",
    metaTitle: "Ortodonție Baia Mare | Aparate Dentare & Invisalign – Deental",
    metaDescription: "Ortodonție la Deental: aparate dentare fixe și alignere invizibile Invisalign, pentru copii și adulți. Consultație cu scanare digitală 3D. Programează-te online.",
    keywords: [
      "ortodonție Baia Mare",
      "aparat dentar Baia Mare",
      "Invisalign Baia Mare",
      "aliniere dentară preț",
      "aparat dentar copii Baia Mare",
      "gutiere transparente Baia Mare",
    ],
    date: "2025-02-15",
    image: "/assets/services4.webp",
    excerpt: "Aparate dentare fixe și alignere invizibile Invisalign, cu plan de tratament digital personalizat.",
    intro:
      "Un zâmbet aliniat corect nu este doar o chestiune de estetică, ci și de sănătate orală pe termen lung — previne uzura anormală a dinților, problemele articulației și dificultățile de igienizare. La Deental oferim atât aparate dentare fixe clasice, cât și alignere invizibile Invisalign, cu plan de tratament digital personalizat pentru copii și adulți.",
    sections: [
      {
        title: "Aparatele dentare fixe – soluția clasică, eficientă în orice caz",
        content:
          "Aparatele dentare fixe (metalice sau ceramice, mai discrete) rămân soluția cu cea mai largă aplicabilitate, tratând eficient orice tip de malocluzie, inclusiv cazurile complexe. Controalele lunare permit ajustarea progresivă a forței aplicate, iar durata tratamentului variază între 12 și 30 de luni.",
      },
      {
        title: "Alignerele invizibile Invisalign – discreție totală",
        content:
          "Sistemul Invisalign folosește gutiere transparente, aproape invizibile, care se schimbă la fiecare 7–14 zile. Sunt confortabile, se scot la masă și periaj și nu implică restricții alimentare. Planul de tratament este simulat digital încă din prima consultație, astfel încât pacientul vede rezultatul final înainte de a începe.",
      },
      {
        title: "Ortodonția la copii – interceptarea precoce a problemelor",
        content:
          "Prima evaluare ortodontică este recomandată în jurul vârstei de 7 ani, pentru a depista precoce problemele de aliniere sau de dezvoltare a arcadelor. Tratamentul interceptiv la această vârstă poate preveni nevoia unui aparat complex mai târziu, ghidând creșterea corectă a maxilarelor.",
      },
      {
        title: "Retenția – menținerea rezultatului pe termen lung",
        content:
          "La finalul oricărui tratament ortodontic, purtarea gutierelor de retenție (de obicei doar noaptea) este esențială pentru a menține dinții în poziția nou obținută. Fără retenție corectă, dinții tind să revină treptat spre poziția inițială.",
      },
    ],
    faq: [
      {
        q: "De la ce vârstă poate începe un copil tratamentul ortodontic?",
        a: "Prima consultație ortodontică se recomandă în jurul vârstei de 7 ani, chiar dacă tratamentul activ începe de regulă mai târziu, în funcție de dezvoltarea dentiției.",
      },
      {
        q: "Invisalign este la fel de eficient ca aparatul dentar clasic?",
        a: "Pentru majoritatea cazurilor, da. Invisalign tratează eficient dinți strâmbi, spații, ocluzie încrucișată și înghesuiri moderate. Cazurile foarte severe pot necesita încă aparat fix.",
      },
      {
        q: "Cât durează un tratament ortodontic?",
        a: "Între 6 și 30 de luni, în funcție de complexitatea cazului și tipul de aparat ales (fix sau Invisalign).",
      },
      {
        q: "Cât costă un tratament ortodontic la Deental?",
        a: "Prețul depinde de tipul de aparat (fix sau Invisalign) și complexitatea cazului. Stabilim costul exact după consultația cu scanare digitală 3D.",
      },
    ],
    images: [
      { src: "/assets/services4.webp", alt: "Scanare digitală 3D pentru ortodonție" },
      { src: "/assets/dental_patient.avif", alt: "Gutiere Invisalign transparente" },
      { src: "/assets/salon2.webp", alt: "Cabinet ortodonție modern Baia Mare" },
      { src: "/assets/child-patient.webp", alt: "Ortodonție pentru copii la Deental" },
    ],
    relatedServices: ["estetica-dentara", "profilaxie"],
    relatedArticles: ["ortodontie-invizibila", "stomatologie-pediatrica-copii"],
  },
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
