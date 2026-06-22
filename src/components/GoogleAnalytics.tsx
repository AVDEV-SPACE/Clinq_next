// src/components/GoogleAnalytics.tsx
'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

export function GoogleAnalytics() {
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const saved = localStorage.getItem('cookieConsent');
        if (saved) {
          const consent = JSON.parse(saved);
          // Conform banner-ului tău: analytics e cheia pentru Google Analytics
          if (consent?.analytics === true) {
            setConsentGiven(true);
          }
        }
      } catch (err) {
        console.warn('Eroare la parsarea cookieConsent din localStorage', err);
      }
    };

    // Verifică inițial
    checkConsent();

    // Opțional: ascultă schimbări în localStorage (dacă alte tab-uri modifică)
    window.addEventListener('storage', checkConsent);

    // Dacă folosești și vanilla-cookieconsent în paralel, poți adăuga:
    // window.addEventListener('cc:onConsent', checkConsent);
    // window.addEventListener('cc:onChange', checkConsent);

    return () => {
      window.removeEventListener('storage', checkConsent);
      // window.removeEventListener('cc:onConsent', checkConsent);
      // window.removeEventListener('cc:onChange', checkConsent);
    };
  }, []);

  if (!consentGiven) return null;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX', {
            anonymize_ip: true,
            // Opțional: adaugi consent mode v2 dacă vrei compatibilitate Google
            // consent: 'analytics_storage', 'granted' sau 'denied' – dar aici e simplificat
          });
        `}
      </Script>
    </>
  );
}