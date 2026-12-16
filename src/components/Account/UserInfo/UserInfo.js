import { View, Text } from "react-native";
import { Avatar } from "react-native-paper";
import { useAuth } from "../../../hooks";
import { colors } from "../../../styles";
import { styles } from "./UserInfo.styles";

export function UserInfo() {
  const { user } = useAuth();
  const fullName =
    user.firstname && user.lastname
      ? `${user.firstname} ${user.lastname}`
      : user.username || user.email;
  const initial = (fullName || "?").charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <Avatar.Text
        size={56}
        label={initial}
        color="#fff"
        style={{ backgroundColor: colors.primary }}
      />
      <View style={styles.info}>
        <Text style={styles.title}>Bienvenido,</Text>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
    </View>
  );
}
