import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { SignupEvent } from "@/components/analytics/SignupEvent";
import { Analytics } from "@vercel/analytics/next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { Inter, Urbanist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

/*
 * Fonts are self-hosted by next/font at build time.
 * Urbanist → headings/display (font-display). Inter → all UI text (font-sans).
 */
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://conectrz.com"),
  title: {
    default: "Conectrz",
    template: "%s · Conectrz",
  },
  description:
    "Discover and connect with creators living in Japan — UGC, influencer and content creators.",
  openGraph: {
    type: "website",
    siteName: "Conectrz",
    title: "Conectrz",
    description:
      "Discover and connect with creators living in Japan — UGC, influencer and content creators.",
    images: [{ url: "/og-image.png", width: 642, height: 642, alt: "Conectrz" }],
  },
  twitter: {
    card: "summary",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${urbanist.variable} ${inter.variable}`}>
      {/* Google Tag Manager: production only, so local and preview work never sends hits. */}
      {process.env.NODE_ENV === "production" && <GoogleTagManager gtmId="GTM-MFVS9ZP6" />}
      {/* OpenAI ads pixel: production only, same as GTM. */}
      {process.env.NODE_ENV === "production" && (
        <Script id="openai-pixel" strategy="afterInteractive">
          {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"1gfNv89Stes4hNY6rk5bw4",debug:true});`}
        </Script>
      )}
      <body className="min-h-dvh">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <SignupEvent />
        <Analytics />
      </body>
    </html>
  );
}
