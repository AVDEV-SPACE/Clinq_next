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
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93c-.01 2.92.01 5.84-.02 8.75c-.08 1.4-.54 2.79-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21c-1.43.08-2.86-.31-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71c-.02-.5-.03-1-.01-1.49c.18-1.9 1.12-3.72 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72c.02 1.48-.04 2.96-.04 4.44c-.99-.32-2.15-.23-3.02.37c-.63.41-1.11 1.04-1.36 1.75c-.21.51-.15 1.07-.14 1.61c.24 1.64 1.82 3.02 3.5 2.87c1.12-.01 2.19-.66 2.77-1.61c.19-.33.4-.67.41-1.06c.1-1.79.06-3.57.07-5.36c.01-4.03-.01-8.05.02-12.07"/>
                </svg>
              </a>
            </div>

            {/* Citat — sub cele 3 iconițe social */}
            <p className="footer-quote">
              La Dental, pasiunea noastră se reflectă în atenția și grija
              dedicată fiecărui pacient.
            </p>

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