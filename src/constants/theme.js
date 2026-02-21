import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const COLORS = {
    primary: "#005CEE", // Professional Blue
    secondary: "#F5F7FA", // Soft Light Grey
    white: "#FFFFFF",
    textHeader: "#1A1A1A",
    textSub: "#7D7D7D",
    accent: "#E6EEFF", // Light Blue Accent

    // Status Colors
    critical: "#FF3B30", // Red
    moderate: "#FF9500", // Orange
    completed: "#34C759", // Green

    // Gradient Colors
    navyGradient: ["#1A2980", "#26D0CE"],
    blueGradient: ["#005CEE", "#00A1FF"],
    softGradient: ["#F5F7FA", "#FFFFFF"],

    // Liquid Glass
    glassBackground: "rgba(255, 255, 255, 0.7)",
    glassBorder: "rgba(255, 255, 255, 0.3)",
};

export const SPACING = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 40,
};

export const SIZES = {
    width,
    height,
    radius: 20,
    padding: 20,
};

export const SHADOWS = {
    soft: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    medium: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
};
