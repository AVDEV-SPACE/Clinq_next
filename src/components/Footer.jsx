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
              href="https://wa.me/40726306288" 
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
                href="tel:0726306288" 
                className="btn-same-width btn-phone"
                aria-label="Sună acum la Dental"
              >
                Sună-ne: 0726 306 288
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
              <h1>Marinescu</h1>
              <span>© Clinică stomatologică premium · Bulevardul Victor Babeș 29, Timișoara</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;