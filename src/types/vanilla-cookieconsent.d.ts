// src/types/vanilla-cookieconsent.d.ts

// Declarație pentru modulul importat (dacă imporți CookieConsent din 'vanilla-cookieconsent')
declare module 'vanilla-cookieconsent' {
  interface CookieConsentAPI {
    run: (config: any) => void;
    allowedCategory: (category: string) => boolean;
    showPreferences: () => void;
    showSettings?: () => void; // alias comun
    getUserPreferences: () => {
      acceptType: string;
      acceptedCategories: string[];
    };
    // Alte metode utile din docs v3
    eraseCookies: (cookies: string[], path?: string, domains?: string[]) => void;
    updateScripts: () => void;
    validCookie: (name: string) => boolean;
  }

  const CookieConsent: CookieConsentAPI;
  export default CookieConsent;
}

// Declarație globală pentru window.cc (expus de vanilla-cookieconsent v3 când e încărcat via script/CDN sau umd)
declare global {
  interface Window {
    cc?: {
      allowedCategory: (category: string) => boolean;
      consentedCategories?: string[];           // array cu categoriile acceptate
      preferencesModalVisible?: boolean;
      // Poți adăuga mai multe dacă inspectezi în consolă window.cc
    };
  }
}

// Ca să marchezi fișierul ca modul (obligatoriu pentru declare global)
export {};