import type { Metadata, Viewport } from "next";
import { Nunito, Pixelify_Sans } from "next/font/google";
import { InlineScript } from "@/components/inline-script";
import { site } from "@/lib/content";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const pixel = Pixelify_Sans({ variable: "--font-pixelify", subsets: ["latin"] });

const title = "Harsh Dama | Software Engineer";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: `${site.tagline} ${site.status}`,
  alternates: { canonical: "/" },
  openGraph: { title, description: site.tagline, url: "/", siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", creator: "@hdama2008" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1613" },
  ],
};

// Applies a saved theme before first paint. Without one, CSS follows the system setting.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${nunito.variable} ${pixel.variable} antialiased`}
    >
      <body>
        <InlineScript html={themeScript} />
        {children}
      </body>
    </html>
  );
}
