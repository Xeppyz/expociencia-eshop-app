import { StyleSheet } from "react-native";
import { colors } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.navy,
    padding: 20,
  },
  info: {
    marginLeft: 16,
    flex: 1,
  },
  title: {
    fontSize: 14,
    color: colors.navySoft,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  email: {
    fontSize: 13,
    color: colors.navySoft,
  },
});
