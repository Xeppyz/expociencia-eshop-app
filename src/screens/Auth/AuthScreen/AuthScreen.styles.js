import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  scroll: {
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  content: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
  },
  logo: {
    width: "100%",
    height: 70,
    resizeMode: "contain",
    marginBottom: 24,
  },
  card: {
    ...card,
    borderRadius: radius.lg,
    padding: 22,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 20,
    fontSize: 14,
    color: colors.muted,
  },
});
