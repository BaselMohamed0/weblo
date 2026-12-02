"use client";

import { ThemeProvider, useTheme as useNextTheme } from "next-themes";
import { LanguageProvider } from "../../context/LanguageContext";

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}

export function useTheme() {
  return useNextTheme();
}
