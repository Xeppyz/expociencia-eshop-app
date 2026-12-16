import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    flexDirection: "row",
    marginTop: 12,
    padding: 10,
  },
  imageContainer: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
    backgroundColor: "#eef1f7",
    padding: 6,
  },
  image: {
    flex: 1,
    resizeMode: "contain",
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  currentPrice: {
    marginTop: 6,
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
  },
  quantity: {
    fontWeight: "normal",
    color: colors.muted,
  },
});
