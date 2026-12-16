import { View, Text, Pressable } from "react-native";
import { Avatar } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { DateTime } from "luxon";
import { fn, screensName } from "../../../../utils";
import { colors } from "../../../../styles";
import { styles } from "./Order.styles";

export function Order(props) {
  const { order } = props;
  const navigation = useNavigation();
  const data = order.attributes;

  const goToOrder = () => {
    navigation.navigate(screensName.account.order, { id: order.id });
  };

  return (
    <Pressable
      onPress={goToOrder}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Avatar.Icon
        icon="package-variant-closed"
        size={44}
        color={colors.primary}
        style={styles.icon}
      />
      <View style={styles.info}>
        <Text style={styles.title}>Pedido #{order.id}</Text>
        <Text style={styles.date}>
          {DateTime.fromISO(data.createdAt, { locale: "es" }).toFormat(
            "dd/MM/yyyy"
          )}
        </Text>
      </View>
      <Text style={styles.total}>{fn.formatPrice(data.totalPayment)}</Text>
    </Pressable>
  );
}
