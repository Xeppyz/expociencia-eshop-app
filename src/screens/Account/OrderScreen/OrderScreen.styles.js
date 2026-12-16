import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginBottom: 40,
  },
  success: {
    alignItems: "center",
    backgroundColor: colors.successSoft,
    borderRadius: radius.lg,
    padding: 24,
    marginBottom: 12,
  },
  successTitle: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  successText: {
    marginTop: 8,
    fontSize: 15,
    color: colors.muted,
    textAlign: "center",
  },
  successActions: {
    marginTop: 18,
    width: "100%",
    maxWidth: 320,
  },
  summary: {
    ...card,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  summaryLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "bold",
    color: colors.muted,
  },
  summaryValue: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: "bold",
    color: colors.text,
  },
  summaryTotal: {
    color: colors.primary,
  },
  title: {
    fontWeight: "bold",
    fontSize: 20,
    color: colors.text,
  },
});
