export const theme = {
  colors: {
    black: "#000000",
    white: "#FFFFFF",
    primary: "#000000",
    brand: {
      gold: "#D4AF37", // Metallic Gold
      goldLight: "#F1E5AC",
      accent: "#FF4500", // Sunset Orange for CTAs
    },
    gray: {
      900: "#0A0A0A",
      800: "#1A1A1A",
      700: "#2A2A2A",
      600: "#404040",
      500: "#666666",
      400: "#999999",
      300: "#CCCCCC",
      200: "#E1E1E1",
      100: "#F0F0F0",
      50: "#F8F8F8",
    },
    // Highlight colors for specific badges (pastels like the web)
    accent: {
      red: "#FFF5F5",
      redText: "#E53E3E",
      purple: "#FAF5FF",
      purpleText: "#805AD5",
      green: "#F0FFF4",
      greenText: "#38A169",
      blue: "#EBF8FF",
      blueText: "#3182CE",
      gold: "#FEFCBF",
      goldText: "#B7791F",
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  fonts: {
    regular: "Montserrat-Regular",
    medium: "Montserrat-Medium",
    semibold: "Montserrat-SemiBold",
    bold: "Montserrat-Bold",
    black: "Montserrat-Black",
  },
  roundness: {
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
    full: 9999,
  },
  elevation: {
    xs: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.07,
      shadowRadius: 10,
      elevation: 3,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 6,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.15,
      shadowRadius: 24,
      elevation: 10,
    },
    brutal: {
      shadowColor: "#000",
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 4,
    },
  },
};

export const spotlightStyles = {
  container: {
    backgroundColor: "#000",
    overflow: "hidden" as const,
  },
  glow: {
    position: "absolute" as const,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
};
