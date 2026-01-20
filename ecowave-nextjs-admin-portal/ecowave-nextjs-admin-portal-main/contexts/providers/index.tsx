"use client";

import React from "react";
import { AuthProvider } from "../AuthContext";

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Combined provider component that wraps all context providers
 * Add new providers here as needed
 */
export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
};

