import { StyleSheet } from "react-native";
import { card, colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    marginTop: 28,
  },
  title: {
    paddingBottom: 6,
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
  },
  hint: {
    marginBottom: 10,
    fontSize: 14,
    color: colors.muted,
  },
  noAddress: {
    ...card,
    padding: 16,
  },
  noAddressText: {
    marginBottom: 12,
    color: colors.muted,
  },
});
