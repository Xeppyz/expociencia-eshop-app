import { useState } from "react";
import { View, Text, Image, ActivityIndicator } from "react-native";
import { Button, IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { wishlistCtrl } from "../../../../api";
import { useAuth } from "../../../../hooks";
import Toast from "react-native-root-toast";
import { fn, screensName } from "../../../../utils";
import { colors } from "../../../../styles";
import { styles } from "./Product.styles";

export function Product(props) {
  const { product, onReload } = props;
  const productInfo = product.attributes;
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigation = useNavigation();

  const goToProduct = () => {
    navigation.navigate(screensName.home.product, { productId: product.id });
  };

  const deleteFavorite = async () => {
    setLoading(true);
    try {
      await wishlistCtrl.delete(user.id, product.id);
      Toast.show("Eliminado de tu lista de deseos", {
        position: Toast.positions.CENTER,
      });
      onReload();
    } catch (error) {
      Toast.show("Error al eliminar el producto", {
        position: Toast.positions.CENTER,
      });
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.containerImage}>
        <Image
          source={{ uri: productInfo.main_image.data.attributes.url }}
          style={styles.image}
        />
      </View>
      <View style={styles.info}>
        <View>
          <Text style={styles.name} numberOfLines={3} ellipsizeMode="tail">
            {productInfo.title}
          </Text>
          <View style={styles.prices}>
            <Text style={styles.currentPrice}>
              {fn.formatPrice(
                fn.calcPrice(productInfo.price, productInfo.discount)
              )}
            </Text>
            {productInfo.discount > 0 && (
              <Text style={styles.oldPrice}>
                {fn.formatPrice(productInfo.price)}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            style={styles.btnGoToProduct}
            mode="contained"
            onPress={goToProduct}
          >
            Ver producto
          </Button>
          <IconButton
            icon="trash-can-outline"
            iconColor={colors.danger}
            style={styles.btnDelete}
            onPress={deleteFavorite}
          />
        </View>
      </View>

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
    </View>
  );
}
