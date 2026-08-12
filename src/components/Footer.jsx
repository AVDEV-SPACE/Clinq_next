// src/components/Footer/Footer.jsx
'use client';

import React from "react";
import Link from 'next/link'; 
import "./footer.css";

const Footer = () => {
  return (
    <footer className="mask-gradient-wave">
      {/* Straturile de fundal */}
      <div className="bg-mask-layer" />
      <div className="blend-top" />
      <div className="blend-bottom" />
      
      {/* Conținutul */}
      <div className="content">
        {/* SECȚIUNE NOUĂ - Mesajul de programare SUS */}
        <div className="footer-message">
          <p className="footer-message-text">
            La Dental, programarea este simplă și 100% online.<br />
            Fără apeluri, fără așteptare la telefon.
          </p>
        </div>

        <div className="footer-row footer-row-top">
          {/* STÂNGA – Link-uri și Social */}
          <div className="footer-links-section">
            {/* Social Links - Flex on mobile */}
            <div className="footer-social-links">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <circle cx="17.5" cy="6.5" r="1.5"></circle>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a6 6 0 0 0-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.6915026,4.4744748 L16.6915026,4.4744748 C16.4744748,2.1160905 14.5140562,0.0316335019 12.0316335,0.0316335019 L12.0316335,0.0316335019 C9.54915254,0.0316335019 7.58873396,2.1160905 7.37169575,4.4744748 L7.37169575,4.4744748 C7.37169575,4.4744748 7.30597015,5.28324873 7.30597015,6.04743082 L7.30597015,12.4024695 C7.30597015,14.3628881 5.72025348,15.9485788 3.75994541,15.9485788 L3.75994541,15.9485788 C1.79963734,15.9485788 0.215009662,14.3628881 0.215009662,12.4024695 L0.215009662,11.4169748 C0.215009662,7.06614419,3.62613624,3.57998491,7.81056029,3.57998491 C8.59157657,3.57998491 9.39476155,3.68096196,10.1595844,3.86450854 L10.1595844,6.3573715 C9.36488059,6.10480587 8.56786548,5.96657742,7.7295255,5.96657742 C5.84263904,5.96657742 4.38223197,7.51019569 4.38223197,9.41049377 L4.38223197,12.4024695 C4.38223197,13.8610353 3.13256881,15.0948876 1.63525491,15.0948876 C0.137943105,15.0948876 -1.11071906,13.8610353 -1.11071906,12.4024695 L-1.11071906,5.46945472 C-1.11071906,1.20650944 2.10471589,-2.14126614 6.09846625,-2.14126614 C10.0922166,-2.14126614 13.3081925,1.20650944 13.3081925,5.46945472 L13.3081925,9.41049377 L13.3081925,9.41049377 C13.3081925,10.8690596 14.5578561,12.1029119 16.0551699,12.1029119 L16.0551699,12.1029119 C17.5524838,12.1029119 18.8021473,10.8690596 18.8021473,9.41049377 L18.8021473,4.4744748 C18.8021473,4.4744748 18.7364217,3.59930234 18.6677148,2.71231766 C18.5010471,0.342137963 16.9091953,-1.40651927 14.8006005,-1.40651927 C12.6920057,-1.40651927 11.1001540,-0.128375775 10.9365219,2.17929404"/>
                </svg>
              </a>
            </div>

            {/* Page Links - Column */}
            <div className="footer-links">
              <Link href="/">Servicii</Link>
              <Link href="/despre-noi">Despre noi</Link>
              <Link href="/articole">Articole</Link>
              <Link href="/programare">Programare</Link>
              <a href="/politica-de-cookies">Politica de Cookies</a>
            </div>
          </div>

          {/* DREAPTA – CTA și HARTĂ */}
          <div className="footer-cta">
            <h3 className="foot-hook">Vrei un zâmbet perfect?</h3>
            <div className="footer-buttons-same-width">
              <Link href="/programare" className="btn-same-width btn-online">
                Programează-te online
              </Link>
              
              <a 
                href="tel:0726306288" 
                className="btn-same-width btn-phone"
                aria-label="Sună acum la Dental"
              >
                Sună-ne: 0756 942 811
              </a>

              <a 
                href="https://wa.me/40726306288" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-same-width btn-whatsapp"
              >
                WhatsApp
              </a>
            </div>

            {/* IFRAME GOOGLE MAPS - actualizat cu adresa corectă */}
            <div className="footer-map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2780.523223415542!2d21.2242893!3d45.7488716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47455d8d5d5d5d5d%3A0x123456789abcdef!2sBulevardul%20Victor%20Babe%C8%99%2029%2C%20Timi%C8%99oara%20300226!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hartă - Bulevardul Victor Babeș 29, Timișoara"
                className="footer-map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* JOS – Copyright */}
        <div className="footer-row footer-row-bottom">
          <div className="footer-outro">
            <div className="footer-outro-content">
              <h1>Deental</h1>
              <span>© Clinică stomatologică premium · Bulevardul Victor Babeș 29, Timișoara</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;