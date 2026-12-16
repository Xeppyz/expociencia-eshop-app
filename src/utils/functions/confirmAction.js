import { Alert, Platform } from "react-native";

// Alert.alert no hace nada en la web, asi que alli se usa window.confirm.
export function confirmAction({
  title,
  message,
  confirmText = "Sí",
  cancelText = "No",
  onConfirm,
}) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }

  Alert.alert(
    title,
    message,
    [{ text: cancelText }, { text: confirmText, onPress: onConfirm }],
    { cancelable: true }
  );
}
