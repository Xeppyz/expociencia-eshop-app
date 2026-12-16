import { View, Text } from "react-native";
import { styles } from "./Address.styles";

export function Address(props) {
  const { address } = props;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{address.title}</Text>
      <Text>{address.name}</Text>
      <Text>{address.address}</Text>
      <Text>
        {address.state}, {address.city}, {address.postal_code}
      </Text>
      <Text>{address.country}</Text>
      <Text>Teléfono: {address.phone}</Text>
    </View>
  );
}
