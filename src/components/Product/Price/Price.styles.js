import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  currentPrice: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.primary,
  },
  badge: {
    marginLeft: 12,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  detail: {
    marginTop: 8,
    fontSize: 15,
    color: colors.muted,
  },
  oldPrice: {
    textDecorationLine: "line-through",
  },
  saving: {
    color: colors.success,
    fontWeight: "bold",
  },
});
