// src/app/layout.jsx
import CookieConsentBanner from '@/components/CookieConsentBanner';
import ClientLayout from '../components/ClientLayout';
import './globals.css';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import CookieConsentInit from '@/components/CookieConsentInit';

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>
        <ClientLayout>
          <CookieConsentInit />
          <GoogleAnalytics />
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}