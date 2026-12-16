import { View, Text, StyleSheet } from "react-native";
import { markdownToHtml } from "simple-markdown";
import RenderHtml from "react-native-render-html";
import { card, colors } from "../../../styles";
import { contentWidth } from "../../../utils";

export function Characteristics(props) {
  const { text } = props;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Características</Text>
      <RenderHtml
        contentWidth={contentWidth - 56}
        source={{ html: markdownToHtml(text) }}
        baseStyle={styles.html}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...card,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 6,
  },
  html: {
    color: colors.text,
    fontSize: 15,
  },
});
