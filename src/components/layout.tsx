"use client";

import React from "react";
import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@/contexts/theme-context";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MTThemeProvider>{children}</MTThemeProvider>
    </ThemeProvider>
  );
}

export default Layout;
