import { StyleSheet } from "react-native";
import { colors, radius, shadow } from "../../../../styles";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderRadius: radius.md,
    borderColor: "transparent",
    padding: 16,
    marginTop: 10,
    ...shadow,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  text: {
    color: colors.muted,
    lineHeight: 20,
  },
  checked: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
});
