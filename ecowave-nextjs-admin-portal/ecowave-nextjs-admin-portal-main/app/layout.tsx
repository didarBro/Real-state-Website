import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import { AppProviders } from "../contexts/providers";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ecowave Admin Portal",
  icons: {
    icon: "/logo.ico",
  },
  description:
    "Ecowave Admin Portal - Manage your interior design projects and business",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body
        className={`${urbanist.variable} antialiased`}
        suppressHydrationWarning
      >
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
};

export default RootLayout;
