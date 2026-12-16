import { ScrollView } from "react-native";
import { colors } from "../styles";
import { Search, StatusBar } from "../components/Shared";

export function BasicLayout(props) {
  const { children, hideSearch = false } = props;

  return (
    <>
      <StatusBar backgroundColor="#14224a" barStyle="light-content" />
      {!hideSearch && <Search.Input />}

      <ScrollView style={{ backgroundColor: colors.background }}>{children}</ScrollView>
    </>
  );
}
