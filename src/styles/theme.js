import { Platform } from "react-native";

// Paleta tomada del logo e-Shop: azul marino + naranja.
export const colors = {
  primary: "#ff4a1c",
  primaryDark: "#e03a0e",
  primarySoft: "#ffece6",
  navy: "#14224a",
  navySoft: "#9aa6c4",
  background: "#f3f5f9",
  page: "#e6eaf2",
  surface: "#ffffff",
  text: "#1b2437",
  muted: "#6b7385",
  border: "#e3e7ef",
  danger: "#d9360c",
  success: "#1e9e5a",
  successSoft: "#e4f6ec",
};

export const radius = { sm: 8, md: 14, lg: 20 };

export const shadow = Platform.select({
  android: { elevation: 3 },
  default: {
    shadowColor: "#14224a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
});

export const card = {
  backgroundColor: colors.surface,
  borderRadius: radius.md,
  ...shadow,
};
