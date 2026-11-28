import type { Metadata, Viewport } from "next";
import { Oswald, Roboto_Condensed, Roboto_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/locale-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const display = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sans = Roboto_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "700"],
  variable: "--font-sans",
});

const mono = Roboto_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-mono",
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
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
