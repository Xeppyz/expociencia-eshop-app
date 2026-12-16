import { StyleSheet } from "react-native";
import { colors, radius } from "./theme";

export const form = StyleSheet.create({
  input: {
    marginBottom: 14,
    backgroundColor: colors.surface,
  },
  btnSubmit: {
    paddingVertical: 4,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  btnText: {
    marginTop: 10,
  },
  btnTextLabel: {
    color: colors.navy,
  },
});
