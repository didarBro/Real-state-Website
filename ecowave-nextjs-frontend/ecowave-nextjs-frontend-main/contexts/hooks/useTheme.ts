"use client";

import { useContext } from "react";
import { ThemeContext } from "../providers/ThemeProvider";

/**
 * Custom hook to access theme context
 * @throws Error if used outside ThemeProvider
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
