import { Platform } from "react-native";

const whatsappGreen = "#25D366";
const whatsappTeal = "#128C7E";
const whatsappDarkTeal = "#075E54";

export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#667781",
    buttonText: "#FFFFFF",
    tabIconDefault: "#667781",
    tabIconSelected: whatsappGreen,
    link: whatsappTeal,
    primary: whatsappGreen,
    secondary: whatsappDarkTeal,
    accent: whatsappTeal,
    backgroundRoot: "#ECE5DD",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#F0F0F0",
    backgroundTertiary: "#E9EDEF",
    messageSent: "#DCF8C6",
    messageReceived: "#FFFFFF",
    success: "#25D366",
    error: "#DC3545",
    warning: "#FFC107",
    info: "#128C7E",
    divider: "#E9EDEF",
  },
  dark: {
    text: "#E9EDEF",
    textSecondary: "#8696A0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#8696A0",
    tabIconSelected: whatsappGreen,
    link: whatsappGreen,
    primary: whatsappGreen,
    secondary: "#0B141A",
    accent: whatsappTeal,
    backgroundRoot: "#0B141A",
    backgroundDefault: "#1F2C34",
    backgroundSecondary: "#2A3942",
    backgroundTertiary: "#111B21",
    messageSent: "#005C4B",
    messageReceived: "#1F2C34",
    success: "#25D366",
    error: "#DC3545",
    warning: "#FFC107",
    info: "#128C7E",
    divider: "#2A3942",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
