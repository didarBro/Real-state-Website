import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - Ecowave Admin Portal",
  description: "Sign in to Ecowave Admin Portal",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

