import { StyleSheet } from "react-native";
import { card, colors } from "../../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    backgroundColor: colors.primarySoft,
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  date: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  total: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
  },
});
