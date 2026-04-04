// src/components/Footer/Footer.jsx
'use client';

import React from "react";
import Link from 'next/link'; 
import "./footer.css";

const Footer = () => {
  return (
    <footer>
      {/* SECȚIUNE NOUĂ - Mesajul de programare SUS */}
      <div className="footer-message">
        <p className="footer-message-text">
          La Dental, programarea este simplă și 100% online.<br />
          Fără apeluri, fără așteptare la telefon.
        </p>
      </div>

      <div className="footer-row footer-row-top">
        {/* STÂNGA – Link-uri */}
        <div className="footer-links">
          <Link href="/">Servicii</Link>
          <Link href="/despre-noi">Despre noi</Link>
          <Link href="/articole">Articole</Link>
          <Link href="/programare">Programare</Link>
          <a href="/politica-de-cookies">Politica de Cookies</a>
          <br /><br />
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a 
            href="https://wa.me/40745068273" 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-link"
          >
            WhatsApp
          </a>
        </div>

        {/* DREAPTA – CTA și HARTĂ */}
        <div className="footer-cta">
          <h3 className="foot-hook">Vrei un zâmbet perfect?</h3>
          <div className="footer-buttons-same-width">
            <Link href="/programare" className="btn-same-width btn-online">
              Programează-te online
            </Link>
            
            <a 
              href="tel:0745068273" 
              className="btn-same-width btn-phone"
              aria-label="Sună acum la Dental"
            >
              Sună-ne: 0745 068 273
            </a>

            <a 
              href="https://wa.me/40745068273" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-same-width btn-whatsapp"
            >
              WhatsApp
            </a>
          </div>

          {/* IFRAME GOOGLE MAPS */}
          <div className="footer-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21802.637517175577!2d23.5540917!3d47.6463228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4737eed3b3b3b3b3%3A0x123456789abcdef!2sBaia%20Mare!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Harta orașului Baia Mare"
              className="footer-map"
            ></iframe>
          </div>
        </div>
      </div>

      {/* JOS – Copyright */}
      <div className="footer-row footer-row-bottom">
        <div className="footer-outro">
          <div className="footer-outro-content">
            <h1>Dental</h1>
            <span>© Clinică stomatologică premium · Baia Mare</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;