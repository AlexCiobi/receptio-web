import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import CookieBanner from "@/components/CookieBanner";

const heading = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const body = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

const TITLE = "Receptio | Recepționerul AI care răspunde non-stop";
const DESCRIPTION =
  "Preluăm apelurile, răspundem pe WhatsApp și facem programări automat, în română și engleză, non-stop.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Receptio",
  },
  description: DESCRIPTION,
  applicationName: "Receptio",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "Receptio",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${heading.variable} ${body.variable}`}>
      <body className="font-[family-name:var(--font-dm-sans)] antialiased">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
