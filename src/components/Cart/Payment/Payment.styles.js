import { StyleSheet } from "react-native";
import { colors, radius } from "../../../styles";

export const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    marginBottom: 30,
  },
  title: {
    paddingBottom: 10,
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
  },
  testNote: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 16,
  },
  testNoteText: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },
  inputGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  viewMonthYearInputs: {
    flexDirection: "row",
  },
  inputDate: {
    width: 90,
    marginRight: 10,
    backgroundColor: colors.surface,
  },
  inputCvc: {
    width: 110,
    backgroundColor: colors.surface,
  },
  btn: {
    marginTop: 10,
    borderRadius: radius.md,
  },
  btnContent: {
    paddingVertical: 8,
  },
  btnText: {
    fontSize: 17,
    fontWeight: "bold",
  },
});
