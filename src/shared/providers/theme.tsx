import { useMemo } from "react";

import { ThemeProvider as ThemeProviderStyled } from "styled-components";

import { useUnit } from "effector-react";
import { themeModel } from "@/entities/theme";

export interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const themeMode = useUnit(themeModel.$theme);

  const theme: themeModel.Theme = useMemo(() => {
    switch (themeMode) {
      case "light":
        return {
          mode: "light",
          colors: {
            base: {
              white: "#fff",
              black: "#121212",
            },
            grayScale: {
              gray1: "#e2ddd9",
              gray2: "#b0aca8",
              gray3: "#a8a39d",
              gray4: "#5e5c5a",
              bg: "#ffffff",
            },
            semantic: {
              success: "#22c55e",
              successBg: "#dcfce7",
              warning: "#eab308",
              warningBg: "#fef9c3",
              error: "#ef4444",
              errorBg: "#fee2e2",
              info: "#3b82f6",
              infoBg: "#dbeafe",
            },
          },
          size: {
            maxTablet: 860,
            maxMobile: 640,
          },
          zIndex: {
            backdrop: 3,
            modal: 6,
            notifications: 8,
          },
        };
      case "dark":
        return {
          mode: "dark",
          colors: {
            base: {
              white: "#181818",
              black: "#fff",
            },
            grayScale: {
              gray1: "#434343",
              gray2: "#434343",
              gray3: "#a8a39d",
              gray4: "#8d7966",
              bg: "#f8f1e9",
            },
            semantic: {
              success: "#4ade80",
              successBg: "#166534",
              warning: "#facc15",
              warningBg: "#854d0e",
              error: "#f87171",
              errorBg: "#7f1d1d",
              info: "#60a5fa",
              infoBg: "#1e3a8a",
            },
          },
          size: {
            maxTablet: 860,
            maxMobile: 640,
          },
          zIndex: {
            backdrop: 3,
            modal: 6,
            notifications: 8,
          },
        };
    }
  }, [themeMode]);

  return <ThemeProviderStyled theme={theme}>{children}</ThemeProviderStyled>;
};
