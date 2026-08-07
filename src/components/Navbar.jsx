'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import './navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const [btnPosition, setBtnPosition] = useState({ x: 0, y: 0 });

  const updateButtonPosition = () => {
    if (menuBtnRef.current) {
      const rect = menuBtnRef.current.getBoundingClientRect();
      setBtnPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
  };

  useEffect(() => {
    updateButtonPosition();
    window.addEventListener('resize', updateButtonPosition);
    window.addEventListener('scroll', updateButtonPosition);
    return () => {
      window.removeEventListener('resize', updateButtonPosition);
      window.removeEventListener('scroll', updateButtonPosition);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      {/* NAVBAR PILL DEFAULT */}
      <nav className="navbar">
        <Link href="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          Deental
        </Link>

        <div className="navbar-right">
          <Link href="/Prog-custom" className="navbar-cta">
            Programme Online
          </Link>

          <button
            ref={menuBtnRef}
            className={`navbar-menu-btn ${menuOpen ? 'navbar-menu-btn--open' : ''}`}
            onClick={() => {
              updateButtonPosition();
              setMenuOpen(prev => !prev);
            }}
            aria-label="Toggle menu"
          >
            <span className="menu-bar menu-bar--top" />
            <span className="menu-bar menu-bar--mid" />
            <span className="menu-bar menu-bar--bot" />
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        className={`nav-overlay ${menuOpen ? 'nav-overlay--open' : ''}`}
        style={{
          clipPath: menuOpen
            ? `circle(150% at ${btnPosition.x}px ${btnPosition.y}px)`
            : `circle(0% at ${btnPosition.x}px ${btnPosition.y}px)`
        }}
      >
        <div className="nav-overlay-inner">
          <nav className="nav-overlay-links">
            {[
              { href: '/Servici', label: 'Servicii' },
              { href: '/Despre-noi', label: 'Despre Noi' },
              { href: '/articole', label: 'Articole' },
              { href: '/Prog-custom', label: 'Programare' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }, i) => (
              <a
                key={href}
                href={href}
                className="nav-overlay-link"
                style={{
                  transitionDelay: menuOpen ? `${i * 0.07 + 0.15}s` : '0s'
                }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-overlay-link-num">
                  0{i + 1}
                </span>
                {label}
              </a>
            ))}
          </nav>

        </div>
      </div>
    </>
  );
};

export default Navbar;