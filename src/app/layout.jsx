// src/app/layout.jsx
import CookieConsentBanner from '@/components/CookieConsentBanner';
import ClientLayout from '../components/ClientLayout';
import './globals.css';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import CookieConsentInit from '@/components/CookieConsentInit';
import ChatWidget from '@/components/ChatWidget/ChatWidget';

export const metadata = {
  title: 'Dentaal · Clinică Stomatologică Premium Baia Mare',
  description:
    'Clinică stomatologică premium în Baia Mare — implantologie, fațete ceramice, ortodonție și estetică dentară cu tehnologie de ultimă generație.',
  metadataBase: new URL('https://clinq-next.vercel.app'),
  verification: {
    google: 'verification-code',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#f1ded2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>
        <ClientLayout>
          <CookieConsentInit />
          <GoogleAnalytics />
          {/* landmark <main> — lipsea, cerut de audit-ul de accesibilitate */}
          <main>{children}</main>
          <ChatWidget />
        </ClientLayout>
      </body>
    </html>
  );
}