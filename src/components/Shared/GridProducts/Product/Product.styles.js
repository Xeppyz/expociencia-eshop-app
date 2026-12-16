import { StyleSheet } from "react-native";
import { card, colors, radius } from "../../../../styles";

export const styles = StyleSheet.create({
  container: {
    width: "50%",
    padding: 6,
  },
  pressed: {
    opacity: 0.85,
  },
  card: {
    ...card,
    overflow: "hidden",
  },
  imageContainer: {
    height: 150,
    backgroundColor: "#eef1f7",
    padding: 10,
  },
  image: {
    flex: 1,
    resizeMode: "contain",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    minHeight: 40,
  },
  prices: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    marginTop: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },
  oldPrice: {
    marginLeft: 8,
    fontSize: 13,
    color: colors.muted,
    textDecorationLine: "line-through",
  },
});
