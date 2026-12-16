import { StyleSheet } from "react-native";
import { colors } from "../../styles";

export const styles = StyleSheet.create({
  icon: {
    fontSize: 22,
  },
  tabBar: {
    backgroundColor: colors.navy,
    borderTopWidth: 0,
    height: 62,
    paddingBottom: 6,
    paddingTop: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
  },
  totalCart: {
    position: "absolute",
    top: -6,
    right: -12,
    backgroundColor: colors.primary,
    color: "#fff",
  },
});
