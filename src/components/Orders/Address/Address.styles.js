import { StyleSheet } from "react-native";
import { card, colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    padding: 16,
    marginBottom: 15,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: colors.text,
    paddingBottom: 5,
  },
});
