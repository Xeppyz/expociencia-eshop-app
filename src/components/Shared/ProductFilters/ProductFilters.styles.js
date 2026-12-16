import { StyleSheet } from "react-native";
import { colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: 6,
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.muted,
    textTransform: "uppercase",
    marginTop: 6,
    marginBottom: 6,
  },
  chip: {
    marginRight: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  text: {
    color: colors.text,
  },
  textActive: {
    color: colors.primary,
    fontWeight: "bold",
  },
  total: {
    marginTop: 10,
    fontSize: 13,
    color: colors.muted,
  },
});
