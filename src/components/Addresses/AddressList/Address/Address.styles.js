import { StyleSheet } from "react-native";
import { card, colors } from "../../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    padding: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
    paddingBottom: 5,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
});
