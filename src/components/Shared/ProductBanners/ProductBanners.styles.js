import { StyleSheet } from "react-native";
import { colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
  },
  item: {
    paddingHorizontal: 12,
  },
  carousel: {
    width: "100%",
    height: 170,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    resizeMode: "cover",
  },
  dotsContainer: {
    paddingVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 0,
    backgroundColor: colors.primary,
  },
});
