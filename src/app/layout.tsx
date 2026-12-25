import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EVENT_CONFIG } from "@/config/event";

export const metadata: Metadata = {
  title: `${EVENT_CONFIG.fullBrandName} — Royal Grand Opening Invitation`,
  description: `You are cordially invited to the Opening Ceremony of ${EVENT_CONFIG.fullBrandName} on ${EVENT_CONFIG.dateShort} at ${EVENT_CONFIG.addressLine1}, ${EVENT_CONFIG.addressLine2}.`,
  openGraph: {
    title: `${EVENT_CONFIG.fullBrandName} — Royal Grand Opening`,
    description: `${EVENT_CONFIG.showroomLine}. ${EVENT_CONFIG.dateShort}.`,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-ivory-100 bg-obsidian-950 selection:bg-gold-500/30">
        {children}
      </body>
    </html>
  );
}
