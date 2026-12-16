import { StyleSheet } from "react-native";
import { colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eef1f7",
  },
  image: {
    resizeMode: "contain",
  },
  dotsContainer: {
    paddingVertical: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 0,
    backgroundColor: colors.primary,
  },
});
