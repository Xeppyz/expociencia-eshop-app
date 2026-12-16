import { View, Text } from "react-native";
import { map, size } from "lodash";
import { Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { screensName } from "../../../utils";
import { Address } from "./Address";
import { styles } from "./AddressList.styles";

export function AddressList(props) {
  const { addresses, selectedAddress, setSelectedAddress } = props;
  const navigation = useNavigation();

  const goToAddresses = () => {
    navigation.navigate(screensName.account.root, {
      screen: screensName.account.addresses,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dirección de envío</Text>

      {size(addresses) === 0 ? (
        <View style={styles.noAddress}>
          <Text style={styles.noAddressText}>
            Aún no tienes direcciones guardadas.
          </Text>
          <Button mode="outlined" onPress={goToAddresses}>
            Añadir una dirección
          </Button>
        </View>
      ) : (
        <>
          {!selectedAddress && (
            <Text style={styles.hint}>
              Elige a dónde enviamos tu pedido para continuar con el pago.
            </Text>
          )}
          {map(addresses, (address) => (
            <Address
              key={address.id}
              address={address}
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
            />
          ))}
        </>
      )}
    </View>
  );
}
