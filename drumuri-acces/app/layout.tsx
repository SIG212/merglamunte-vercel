import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MergLaMunte | Tot ce ai nevoie sa mergi la munte",
  description:
    "Generator de trasee, vreme și echipament, analiza cabanelor, calculator avalanșă și starea drumurilor de acces montan — totul într-un singur loc.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,1,0&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        {/* Used by /cabane's editorial design */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,400&family=DM+Mono:wght@400;500&display=swap"
        />
        {/* tokens.css/base.css are pulled into globals.css via @import ...
            layer(base) instead of linked here directly, so their reset
            rules land in @layer base and Tailwind utilities can still
            override them (see globals.css for why). */}
      </head>
      <body className="min-h-full flex flex-col">
        {/* Served from this app's own /public/cdn (copy of repo-root cdn/),
            not https://merglamunte.ro/cdn/components.js: that live file is
            on the old cPanel host with no deploy automation, so edits here
            were silently never reaching production. Keep both copies in
            sync until the real merglamunte.ro DNS/Vercel cutover happens. */}
        <Script src="/cdn/components.js" strategy="beforeInteractive" />
        <mlm-header></mlm-header>
        {children}
        <mlm-footer></mlm-footer>
        <Analytics />
      </body>
    </html>
  );
}
