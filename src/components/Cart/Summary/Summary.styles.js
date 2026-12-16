import { StyleSheet } from "react-native";
import { card, colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    marginTop: 20,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  label: {
    fontSize: 15,
    color: colors.muted,
  },
  value: {
    fontSize: 15,
    color: colors.text,
  },
  free: {
    fontSize: 15,
    fontWeight: "bold",
    color: colors.success,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
  },
});
