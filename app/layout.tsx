import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";
import { CookieConsent, FloatingButtons, LeadProvider, MobileBar, UtmCapture } from "@/components/client";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#141719", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {site.gtagId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gtagId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gtagId}');`}
            </Script>
          </>
        )}
        <LeadProvider>
          <UtmCapture />
          {children}
          <Footer />
          <FloatingButtons />
          <MobileBar />
          <CookieConsent />
        </LeadProvider>
      </body>
    </html>
  );
}
