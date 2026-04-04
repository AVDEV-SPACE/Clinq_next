'use client';

import CookieConsent, { Cookies } from 'react-cookie-consent';
import jsCookie from 'js-cookie';
import { useState, useEffect } from 'react';

export default function CookieConsentBanner() {
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    if (showPreferences) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [showPreferences]);

  const handleAccept = () => {
    console.log('User a acceptat cookies');
  };

  const handleDecline = () => {
    Cookies.remove('ga');
    console.log('User a respins cookies');
  };

  const handlePreferencesSave = () => {
    // Handle save preferences
    setShowPreferences(false);
  };

  return (
    <>
    <CookieConsent
      location="bottom"
      buttonText="Acceptă toate"
      declineButtonText="Respinge"
      cookieName="myCookieConsent"
      enableDeclineButton
      flipButtons
      expires={365}
      onAccept={handleAccept}
      onDecline={handleDecline}

      style={{
        background: 'rgba(28, 16, 9, 0.705)',
        backdropFilter: 'blur(60px) saturate(9)',
        WebkitBackdropFilter: 'blur(60px) saturate(9)',
        border: '1px solid rgba(212, 102, 60, 0.22)',
        borderRadius: '6px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
        color: '#fffcf5',
        padding: '1rem 1.6rem',
        fontSize: '1.05rem',
        zIndex: 9999,
        lineHeight: '1.55',
        width: 'min(820px, 92vw)',
        bottom: '16px',
        position: 'fixed',
        left: '50%',
        transform: 'translateX(-50%)',
      }}
      
      contentStyle={{
        marginRight: '2.5rem',
        maxWidth: '90%',
      }}
      
      buttonStyle={{
        background: 'linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
        color: 'white',
        fontWeight: 600,
        fontSize: '1.05rem',
        padding: '0.5rem 1.5rem',
        borderRadius: '9999px',
        border: 'none',
        boxShadow: '0 6px 22px rgba(251, 146, 60, 0.42)',
        cursor: 'pointer',
        transition: 'all 0.28s ease',
      }}
      
      declineButtonStyle={{
        background: 'linear-gradient(-135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
        color: '#fffcf5',
        fontWeight: 500,
        fontSize: '1.05rem',
        padding: '0.5rem 1.5rem',
        border: '2px solid #ff9138',
        borderRadius: '9999px',
        cursor: 'pointer',
        transition: 'all 0.28s ease',
      }}
      
      buttonClasses="hover:scale-105 hover:shadow-2xl hover:brightness-110"
      declineButtonClasses="hover:bg-[rgba(216,114,54,0.15)] hover:border-[rgba(216,114,54,0.85)]"
    >
      <span style={{ fontWeight: 400 }}>
        Folosim cookie-uri pentru a-ți oferi cea mai bună experiență, analiză trafic și funcționalități esențiale.{' '}
        <button
          onClick={() => setShowPreferences(true)}
          style={{
            color: '#fb923c',
            background: 'none',
            border: 'none',
            textDecoration: 'underline',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '1rem',
            marginLeft: '10px',
          }}
        >
          Preferințe Cookie-uri
        </button>
      </span>
      <a
        href="/politica-de-cookies"
        style={{
          color: '#fb923c',
          textDecoration: 'underline',
          fontWeight: 700,
          transition: 'color 0.2s',
          fontSize: '1rem',
        }}
        onMouseOver={(e) => (e.currentTarget.style.color = '#ffffff')}
        onMouseOut={(e) => (e.currentTarget.style.color = '#fb923c')}
      >
        Vezi Politica de Cookies
      </a>
    </CookieConsent>

    {showPreferences && (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onClick={() => setShowPreferences(false)}
      >
        <div
          className="cookie-modal-content"
          style={{
            background: 'var(--c-dark)',
            padding: '2rem',
            borderRadius: '16px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Preferințe Cookie-uri</h3>
          <p style={{ color: '#ccc', marginBottom: '1rem' }}>
            Gestionează preferințele pentru cookie-uri. Poți accepta sau respinge diferite categorii.
          </p>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ color: '#fff', display: 'block', marginBottom: '0.5rem' }}>
              <input type="checkbox" defaultChecked /> Cookie-uri esențiale
            </label>
            <label style={{ color: '#fff', display: 'block', marginBottom: '0.5rem' }}>
              <input type="checkbox" /> Cookie-uri de analiză
            </label>
            <label style={{ color: '#fff', display: 'block' }}>
              <input type="checkbox" /> Cookie-uri de marketing
            </label>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setShowPreferences(false)}
              style={{
                background: 'transparent',
                color: '#fb923c',
                border: '1px solid #fb923c',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Anulează
            </button>
            <button
              onClick={handlePreferencesSave}
              style={{
                background: '#fb923c',
                color: '#fff',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Salvează
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}