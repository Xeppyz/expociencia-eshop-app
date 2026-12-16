import { StyleSheet } from "react-native";
import { colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    width: "100%",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    height: 76,
    borderTopWidth: 1,
    borderColor: colors.border,
    shadowColor: "#14224a",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },
  wishlist: {
    width: 64,
    marginRight: 10,
  },
  buy: {
    flex: 1,
  },
});
