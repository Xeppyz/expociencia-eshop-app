import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../../../../styles";

const { height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    backgroundColor: "#fff",
    width: "100%",
    height,
  },
  historyItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderWidth: 0,
    borderBottomWidth: 0.2,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    color: colors.navy,
    fontSize: 16,
    fontWeight: "bold",
  },
});
