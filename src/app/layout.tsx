import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppNav } from "@/components/layout/AppNav";
import { StoreHydrator } from "@/components/providers/StoreHydrator";
import { loadAppData } from "@/lib/data";
import { APP_NAME } from "@/constants/app";

const inter = Inter({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Gestión de finanzas personales y promociones",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = await loadAppData();

  return (
    <html lang="es">
      <body className={inter.className}>
        <StoreHydrator {...data} />
        <AppNav />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
