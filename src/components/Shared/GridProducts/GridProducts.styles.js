import { StyleSheet } from "react-native";
import { colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginTop: 4,
  },
  title: {
    fontWeight: "bold",
    fontSize: 22,
    color: colors.text,
    marginBottom: 10,
    marginHorizontal: 6,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
});
