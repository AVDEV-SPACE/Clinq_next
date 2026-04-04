'use client';

import { useState, useEffect } from 'react';
import '../styles/cookie-consent-overrides.css';

export default function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('cookieConsent');
    if (!savedConsent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setIsVisible(false);
  };

  const handleReject = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    setPreferences(onlyNecessary);
    localStorage.setItem('cookieConsent', JSON.stringify(onlyNecessary));
    setIsVisible(false);
  };

  const togglePreference = (category) => {
    if (category === 'necessary') return;
    setPreferences(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  const [showSettings, setShowSettings] = useState(false);

  if (!isVisible) return null;

  return (
    <>
      {showSettings && <div className="cookie-overlay" onClick={() => setShowSettings(false)} />}
      
      <div className={`cookie-banner ${showSettings ? 'blurred' : ''}`}>
        <div className="cookie-content">
          <div className="cookie-text">
            <p className="cookie-description">
              <span style={{ fontWeight: 400 }}>
                Folosim cookie-uri pentru a-ți oferi cea mai bună experiență, 
                analiză trafic și funcționalități esențiale.{' '}
              </span>
              <a href="/politica-de-cookies" className="cookie-link">
                Vezi Politica de Cookies
              </a>
            </p>
          </div>
          
          <div className="cookie-actions">
            <button 
              className="cookie-btn reject-btn"
              onClick={handleReject}
            >
              Respinge
            </button>
            
            <button 
              className="cookie-btn settings-btn"
              onClick={() => setShowSettings(true)}
            >
              Setări
            </button>
            
            <button 
              className="cookie-btn accept-btn"
              onClick={handleAcceptAll}
            >
              Acceptă toate
            </button>
          </div>
        </div>
      </div>

      {/* Modal pentru setări - cu același stil portocaliu */}
      {showSettings && (
        <div className="cookie-settings-modal">
          <div className="settings-header">
            <h3>Preferințe cookie-uri</h3>
            <button 
              className="close-btn"
              onClick={() => setShowSettings(false)}
              aria-label="Închide"
            >
              ✕
            </button>
          </div>

          <div className="settings-sections">
            <div className="settings-section necessary-section">
              <div className="section-header">
                <h4>Strict necesare</h4>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={true}
                    disabled
                    readOnly
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <p className="section-description">Esențiale pentru funcționarea site-ului.</p>
            </div>

            <div className="settings-section">
              <div className="section-header">
                <h4>Analitice</h4>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={preferences.analytics}
                    onChange={() => togglePreference('analytics')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <p className="section-description">Statistici anonime de trafic (Google Analytics).</p>
            </div>

            <div className="settings-section">
              <div className="section-header">
                <h4>Marketing</h4>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={preferences.marketing}
                    onChange={() => togglePreference('marketing')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <p className="section-description">Reclame personalizate (Meta Pixel etc.).</p>
            </div>
          </div>

          <div className="settings-actions">
            <button 
              className="settings-action-btn reject-all-btn"
              onClick={() => {
                setPreferences({
                  necessary: true,
                  analytics: false,
                  marketing: false
                });
              }}
            >
              Respinge toate
            </button>
            
            <button 
              className="settings-action-btn save-btn"
              onClick={handleSavePreferences}
            >
              Salvează alegerile
            </button>
            
            <button 
              className="settings-action-btn accept-all-btn"
              onClick={handleAcceptAll}
            >
              Acceptă toate
            </button>
          </div>
        </div>
      )}
    </>
  );
}