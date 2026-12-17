import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Lora } from "next/font/google";
import "./globals.css";

const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Lora({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

const SITE_NAME = "PrisX AI Platform";
const SITE_DESCRIPTION =
  "The PrisX AI API for MPR 4.1 (Aria 4.1 + Sonata 4.1 SFT), the model that charts maimai DX songs. Closed beta, non-commercial.";

/*
 * The social card is a static file (public/og.png, rendered by `npm run og`), not an
 * opengraph-image route: that would add Satori and resvg to a Worker bundle near its size limit.
 */
export const metadata: Metadata = {
  metadataBase: new URL(process.env.PLATFORM_URL ?? "https://platform.prisx.tech"),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "PrisX AI" }],
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og.png?v=4.1", width: 1200, height: 630, alt: "PrisX AI Platform. Chart a song, with MPR 4.1." }],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION, images: ["/og.png?v=4.1"] },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0c",
  colorScheme: "dark",
};

/** Marks the document as scripted before paint, so reveal styles never hide content without JS. */
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
