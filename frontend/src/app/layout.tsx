import type { Metadata } from "next";
import { AuthProvider } from "../context/authContext";
import { ThemeProvider } from "../context/themeContext";
import { Plus_Jakarta_Sans, Montserrat } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-display-outline",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kmegle.aadinadhan.me"),
  title: "KMegle | Talk to your campus.",
  description:
    "Meet random people from IIIT Kottayam. One conversation at a time. Verified Google sign-in required.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "KMegle",
    title: "KMegle | Talk to your campus.",
    description:
      "Meet random people from IIIT Kottayam. One conversation at a time.",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/icons/app-mark.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${montserrat.variable}`}
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('kmegle_theme');document.documentElement.classList.toggle('dark',t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches));}catch(e){}",
          }}
        />
        <meta name="theme-color" content="#FAF8F6" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "KMegle",
              url: "https://kmegle.aadinadhan.me",
              description:
                "Video and text for adult IIIT Kottayam students. Verified Google sign-in required.",
              applicationCategory: "SocialNetworkingApplication",
              operatingSystem: "Web",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className={plusJakarta.className}>
        <AuthProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
