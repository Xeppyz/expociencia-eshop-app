import { View, Text } from "react-native";
import { Button, Avatar } from "react-native-paper";
import { colors } from "../../../styles";
import { styles } from "./EmptyState.styles";

export function EmptyState(props) {
  const {
    icon = "information-outline",
    title,
    text,
    actionLabel,
    onAction,
  } = props;

  return (
    <View style={styles.container}>
      <Avatar.Icon
        icon={icon}
        size={72}
        color={colors.primary}
        style={styles.icon}
      />
      <Text style={styles.title}>{title}</Text>
      {text && <Text style={styles.text}>{text}</Text>}
      {actionLabel && (
        <Button
          mode="contained"
          style={styles.button}
          contentStyle={styles.buttonContent}
          onPress={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </View>
  );
}
