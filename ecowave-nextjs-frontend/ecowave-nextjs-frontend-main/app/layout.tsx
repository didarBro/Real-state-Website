import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import Footer from "../sections/Shared/footer/Footer";
import Navbar from "../sections/Shared/navbar/Navbar";
import { ReactQueryProvider } from "../lib/react-query/providers";
import { AppProviders } from "../contexts/providers";
import { ScrollToTopButton } from "../components/common";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ecowave Consultant Studio",
  icons: {
    icon: "/logo.ico",
  },
  description:
    "Ecowave Consultant Studio is a consulting company that provides consulting services to businesses and individuals",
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
        data-theme="light"
      >
        <ReactQueryProvider>
          <AppProviders>
            <Navbar />
            {children}
            <Footer />
            <ScrollToTopButton />
          </AppProviders>
        </ReactQueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
