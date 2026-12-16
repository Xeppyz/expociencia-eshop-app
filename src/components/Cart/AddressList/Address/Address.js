import { View, Text, Pressable } from "react-native";
import { Avatar } from "react-native-paper";
import { colors } from "../../../../styles";
import { styles } from "./Address.styles";

export function Address(props) {
  const { address, selectedAddress, setSelectedAddress } = props;
  const data = address.attributes;
  const isSelected = address.id === selectedAddress?.id;

  return (
    <Pressable onPress={() => setSelectedAddress(address)}>
      <View style={[styles.container, isSelected && styles.checked]}>
        <View style={styles.header}>
          <Text style={styles.title}>{data.title}</Text>
          {isSelected && (
            <Avatar.Icon
              icon="check"
              size={24}
              color="#fff"
              style={{ backgroundColor: colors.primary }}
            />
          )}
        </View>
        <Text style={styles.text}>{data.name}</Text>
        <Text style={styles.text}>{data.address}</Text>
        <Text style={styles.text}>
          {data.state}, {data.city}, {data.postal_code}
        </Text>
        <Text style={styles.text}>{data.country}</Text>
        <Text style={styles.text}>Teléfono: {data.phone}</Text>
      </View>
    </Pressable>
  );
}
