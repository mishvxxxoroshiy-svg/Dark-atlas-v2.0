import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/locale-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VantaPresence } from "@/components/vanta/vanta-presence";
import "./globals.css";

const display = localFont({
  src: "../fonts/Oswald-variable.ttf",
  variable: "--font-display",
  weight: "200 700",
  display: "swap",
});

const sans = localFont({
  src: "../fonts/RobotoCondensed-variable.ttf",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "../fonts/RobotoMono-variable.ttf",
  variable: "--font-mono",
  weight: "100 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DARK ATLAS — атлас неизвестного",
    template: "%s — DARK ATLAS",
  },
  description:
    "Интерактивная платформа расследований: карта мира, архив, досье, граф связей и внешние источники — с явным разделением фактов и версий.",
};

export const viewport: Viewport = {
  themeColor: "#0a0c10",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <LocaleProvider initialLocale={locale}>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <VantaPresence linkLabel={locale === "en" ? "Open VANTA space" : locale === "kk" ? "VANTA кеңістігін ашу" : "Открыть пространство VANTA"} />
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
