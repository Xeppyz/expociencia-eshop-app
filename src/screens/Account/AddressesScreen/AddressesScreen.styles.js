import { StyleSheet } from "react-native";
import { card, colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.background,
  },
  addAddress: {
    ...card,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addAdressText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
  },
  loading: {
    marginTop: 20,
  },
  noAddressText: {
    textAlign: "center",
    paddingTop: 20,
    fontSize: 16,
    color: colors.muted,
  },
});
