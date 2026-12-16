import { View, Text } from "react-native";
import { Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-root-toast";
import { addressCtrl } from "../../../../api";
import { fn, screensName } from "../../../../utils";
import { colors } from "../../../../styles";
import { styles } from "./Address.styles";

export function Address(props) {
  const { addressId, address, onReload } = props;
  const navigation = useNavigation();

  const goToUpdateAddress = () => {
    navigation.navigate(screensName.account.addEditAddress, {
      addressId,
    });
  };

  const deleteAddressAlert = () => {
    fn.confirmAction({
      title: "Eliminar dirección",
      message: `¿Estás seguro de que quieres eliminar la dirección (${address.title})?`,
      confirmText: "Sí, eliminar",
      cancelText: "Cancelar",
      onConfirm: deleteAddress,
    });
  };

  const deleteAddress = async () => {
    try {
      await addressCtrl.delete(addressId);
      onReload();
      Toast.show("Dirección eliminada", { position: Toast.positions.CENTER });
    } catch (error) {
      Toast.show("Error al eliminar la dirección", {
        position: Toast.positions.CENTER,
      });
    }
  };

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

      <View style={styles.actions}>
        <Button mode="contained-tonal" icon="pencil-outline" onPress={goToUpdateAddress}>
          Editar
        </Button>
        <Button mode="outlined" icon="trash-can-outline" textColor={colors.danger} onPress={deleteAddressAlert}>
          Eliminar
        </Button>
      </View>
    </View>
  );
}
