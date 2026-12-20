import React from 'react';

export interface ChooseUsCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

/* Cele 4 motive din secțiunea „De ce noi".
   Extrase din About.tsx ca să poată fi consumate și de <HeroOptimized />,
   care preia primul card („Tehnologie Premium") în rândul de jos al hero-ului,
   lăsând restul de 3 în grila de sub hero. */
export const chooseUsCards: ChooseUsCard[] = [
            {
              title: "Tehnologie Premium",
              desc: "Utilizăm cele mai moderne echipamente: scanere intraorale 3D, radiologie digitală și computer tomograf pentru diagnostice precise și tratamente eficiente.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="g1" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Calitate Documentată",
              desc: "Fiecare tratament este realizat cu materiale certificate, protocoale verificate și urmărire clinică riguroasă pe termen lung.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="url(#g2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 6V12L16 14" stroke="url(#g2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="g2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Echipă de Specialiști",
              desc: "Medici cu peste 15 ani de experiență în implantologie, endodonție, chirurgie oro-maxilo-facială și estetică dentară, formați în clinici de top din Europa.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8.5 11C10.7091 11 12.5 9.20914 12.5 7C12.5 4.79086 10.7091 3 8.5 3C6.29086 3 4.5 4.79086 4.5 7C4.5 9.20914 6.29086 11 8.5 11Z" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20 8V14M23 11H17" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round"/>
                  <defs><linearGradient id="g3" x1="1" y1="3" x2="23" y2="21" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
            {
              title: "Suport de Urgență",
              desc: "Suntem alături de tine 24/7 în caz de urgențe stomatologice. Oferim asistență rapidă și eficientă pentru orice problemă dentară neașteptată.",
              icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22Z" stroke="url(#g4)" strokeWidth="1.5"/>
                  <path d="M12 6V12M12 16H12.01" stroke="url(#g4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 12H21M12 3V21" stroke="url(#g4)" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round"/>
                  <defs><linearGradient id="g4" x1="2" y1="2" x2="23" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#852b0d"/><stop offset="0.5" stopColor="#f0722f"/><stop offset="1" stopColor="#fb923c"/></linearGradient></defs>
                </svg>
              ),
            },
];
