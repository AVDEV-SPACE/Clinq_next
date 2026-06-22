import './cookies.css'
export const metadata = {
  title: 'Politica de Cookies | Privacy',
  description: 'Informații complete și conforme GDPR despre cookie-urile folosite pe site-ul .',
};

export default function PoliticaCookies() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="cookies-container">
        <h1 className="cookies-title">Politica de Cookies</h1>

        <p className="cookies-update-date">Ultima actualizare: Ianuarie 2026</p>

        <section className="cookies-section">
          <h2 className="cookies-section-title">Ce sunt cookie-urile?</h2>
          <p className="cookies-paragraph">
            Cookie-urile sunt fișiere text mici pe care un site web le plasează pe dispozitivul tău (computer, telefon, tabletă) atunci când îl accesezi. Acestea permit site-ului să recunoască dispozitivul tău și să stocheze informații precum preferințe, setări sau date de navigare.
          </p>
          <p className="cookies-paragraph">
            Majoritatea site-urilor moderne folosesc cookie-uri pentru a îmbunătăți experiența utilizatorului, pentru analiză a traficului și, în unele cazuri, pentru publicitate personalizată.
          </p>
        </section>

        <section className="cookies-section">
          <h2 className="cookies-section-title">Tipuri de cookie-uri utilizate pe acest site</h2>

          <div className="cookies-card">
            <h3 className="cookies-card-title">1. Cookie-uri strict necesare</h3>
            <p className="cookies-paragraph">
              Acestea sunt esențiale pentru funcționarea corectă a site-ului (ex: menținerea sesiunii de navigare, securitate de bază). Nu necesită consimțământul tău și nu pot fi dezactivate fără a afecta funcționalitatea site-ului.
            </p>
            <p className="cookies-small-text">
              Exemple: cookie-uri de sesiune, preferințe de limbă esențiale.
            </p>
          </div>

          <div className="cookies-card">
            <h3 className="cookies-card-title">2. Cookie-uri de performanță / analitice</h3>
            <p className="cookies-paragraph">
              Ne ajută să înțelegem cum interacționează vizitatorii cu site-ul (pagini vizitate, timp petrecut, erori). Datele sunt agregate și anonimizate.
            </p>
            <p className="cookies-small-text">
              Furnizor: Google Ireland Limited (Google Analytics). Durată: până la 2 ani (ex. _ga, _gid, _gat).
            </p>
          </div>

          <div className="cookies-card">
            <h3 className="cookies-card-title">3. Cookie-uri de marketing / targetare</h3>
            <p className="cookies-paragraph">
              Sunt folosite pentru a afișa reclame relevante pe alte site-uri sau pentru retargeting (ex. Facebook Pixel, dacă este integrat).
            </p>
            <p className="cookies-small-text">
              Furnizor: Meta Platforms Ireland Limited. Durată: variabilă, până la 90 de zile sau mai mult.
            </p>
          </div>

          <div className="cookies-card">
            <h3 className="cookies-card-title">4. Cookie-uri de la terți (embed-uri externe)</h3>
            <p className="cookies-paragraph">
              Dacă integrăm conținut extern (ex. videouri YouTube, hărți Google Maps), furnizorii respectivi pot seta propriile cookie-uri. Verifică politicile lor individuale.
            </p>
          </div>
        </section>

        <section className="cookies-section">
          <h2 className="cookies-section-title">Baza legală și consimțământ</h2>
          <p className="cookies-paragraph">
            Pentru cookie-urile strict necesare: baza legală este interesul legitim (art. 6 alin. (1) lit. f) din GDPR) și necesitatea tehnică (Legea nr. 506/2004).
          </p>
          <p className="cookies-paragraph">
            Pentru celelalte categorii: procesarea se bazează exclusiv pe consimțământul tău liber, informat și specific (art. 6 alin. (1) lit. a) din GDPR + art. 5 alin. (3) din Directiva ePrivacy). Consimțământul se acordă prin interacțiunea cu banner-ul de cookies. Poți retrage oricând consimțământul fără a afecta legalitatea prelucrărilor anterioare.
          </p>
        </section>

        <section className="cookies-section">
          <h2 className="cookies-section-title">Cum gestionezi cookie-urile?</h2>
          <ul className="cookies-list">
            <li>Poți modifica sau retrage consimțământul oricând prin banner-ul de cookies de pe site.</li>
            <li>Poți șterge cookie-urile existente din setările browser-ului (secțiunea „Confidențialitate” sau „Șterge date de navigare”).</li>
            <li>Poți bloca complet cookie-urile în setările browser-ului, dar acest lucru poate afecta funcționalitatea anumitor părți ale site-ului.</li>
            <li>
              Resurse suplimentare:{' '}
              <a href="https://www.youronlinechoices.eu/ro/" className="cookies-link">
                Your Online Choices
              </a>{' '}
              (pentru opt-out de la publicitate comportamentală).
            </li>
          </ul>
        </section>

        <section className="cookies-section">
          <h2 className="cookies-section-title">Actualizări și contact</h2>
          <p className="cookies-paragraph">
            Putem actualiza această politică periodic. Versiunea curentă este cea publicată pe site.
          </p>
          <p className="cookies-paragraph">
            Pentru întrebări legate de cookie-uri sau date personale: contactează-ne la <strong>contact@gmail.ro</strong> (sau adresa ta reală).
          </p>
        </section>
      </div>
    </main>
  );
}