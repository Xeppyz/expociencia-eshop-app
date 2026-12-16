import { ScrollView } from "react-native";
import { colors } from "../styles";
import { StatusBar } from "../components/Shared";

export function CartLayout(props) {
  const { children } = props;

  return (
    <>
      <StatusBar backgroundColor="#14224a" barStyle="light-content" />
      <ScrollView style={{ backgroundColor: colors.background }}>{children}</ScrollView>
    </>
  );
}
