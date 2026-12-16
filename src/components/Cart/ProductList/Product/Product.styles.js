import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../../styles";

export const styles = StyleSheet.create({
  container: {
    ...card,
    flexDirection: "row",
    marginTop: 12,
    padding: 10,
    overflow: "hidden",
  },
  imageContainer: {
    width: 110,
    height: 110,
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
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  currentPrice: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
  },
  unit: {
    fontSize: 12,
    fontWeight: "normal",
    color: colors.muted,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectQuantity: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: radius.sm,
  },
  btnQuantity: {
    margin: 0,
    width: 34,
    height: 34,
  },
  quantity: {
    minWidth: 26,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  btnDelete: {
    margin: 0,
  },
});
