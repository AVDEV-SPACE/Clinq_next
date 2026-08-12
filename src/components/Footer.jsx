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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="11" fill="currentColor"/>
                  <path d="M16.6915026,4.4744748 C16.4744748,2.1160905 14.5140562,0.0316335019 12.0316335,0.0316335019 C9.54915254,0.0316335019 7.58873396,2.1160905 7.37169575,4.4744748 C7.37169575,4.4744748 7.30597015,5.28324873 7.30597015,6.04743082 L7.30597015,12.4024695 C7.30597015,14.3628881 5.72025348,15.9485788 3.75994541,15.9485788 C1.79963734,15.9485788 0.215009662,14.3628881 0.215009662,12.4024695 L0.215009662,11.4169748 C0.215009662,7.06614419 3.62613624,3.57998491 7.81056029,3.57998491 C8.59157657,3.57998491 9.39476155,3.68096196 10.1595844,3.86450854 L10.1595844,6.3573715 C9.36488059,6.10480587 8.56786548,5.96657742 7.7295255,5.96657742 C5.84263904,5.96657742 4.38223197,7.51019569 4.38223197,9.41049377 L4.38223197,12.4024695 C4.38223197,13.8610353 3.13256881,15.0948876 1.63525491,15.0948876 C0.137943105,15.0948876 -1.11071906,13.8610353 -1.11071906,12.4024695 L-1.11071906,5.46945472 C-1.11071906,1.20650944 2.10471589,-2.14126614 6.09846625,-2.14126614 C10.0922166,-2.14126614 13.3081925,1.20650944 13.3081925,5.46945472 L13.3081925,9.41049377 C13.3081925,10.8690596 14.5578561,12.1029119 16.0551699,12.1029119 C17.5524838,12.1029119 18.8021473,10.8690596 18.8021473,9.41049377 L18.8021473,4.4744748" fill="white" transform="translate(2.5 5)"/>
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