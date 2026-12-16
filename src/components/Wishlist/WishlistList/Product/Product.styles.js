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
  containerImage: {
    width: 120,
    height: 140,
    borderRadius: radius.md,
    backgroundColor: "#eef1f7",
    padding: 6,
  },
  image: {
    flex: 1,
    resizeMode: "contain",
  },
  info: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  prices: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 6,
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
  },
  oldPrice: {
    marginLeft: 8,
    fontSize: 14,
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  btnGoToProduct: {
    flex: 1,
    borderRadius: radius.md,
    marginRight: 8,
  },
  btnDelete: {
    margin: 0,
  },
  loading: {
    backgroundColor: "#000",
    opacity: 0.4,
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
  },
});
