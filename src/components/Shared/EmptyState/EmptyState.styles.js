import { StyleSheet } from "react-native";
import { colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 30,
  },
  icon: {
    backgroundColor: colors.primarySoft,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  text: {
    marginTop: 8,
    fontSize: 15,
    color: colors.muted,
    textAlign: "center",
  },
  button: {
    marginTop: 20,
    borderRadius: radius.md,
  },
  buttonContent: {
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
});
