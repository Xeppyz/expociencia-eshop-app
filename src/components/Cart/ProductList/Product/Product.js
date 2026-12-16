import { View, Text, Image } from "react-native";
import { IconButton } from "react-native-paper";
import Toast from "react-native-root-toast";
import { useCart } from "../../../../hooks";
import { fn } from "../../../../utils";
import { colors } from "../../../../styles";
import { styles } from "./Product.styles";

export function Product(props) {
  const { product } = props;
  const { deleteProduct, increaseProduct, decreaseProduct } = useCart();

  const mainImagen = product.main_image.data.attributes.url;
  const unitPrice = fn.calcPrice(product.price, product.discount);

  const onDeleteProduct = async () => {
    await deleteProduct(product.id);
    Toast.show("Producto eliminado del carrito", {
      position: Toast.positions.CENTER,
    });
  };
  const onIncreaseProduct = () => increaseProduct(product.id);
  const onDecreaseProduct = () => decreaseProduct(product.id);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: mainImagen }} style={styles.image} />
      </View>

      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
            {product.title}
          </Text>
          <Text style={styles.currentPrice}>
            {fn.formatPrice(unitPrice)}{" "}
            <Text style={styles.unit}>/ unidad</Text>
          </Text>
        </View>

        <View style={styles.actions}>
          <View style={styles.selectQuantity}>
            <IconButton
              icon="minus"
              iconColor={colors.navy}
              size={18}
              style={styles.btnQuantity}
              onPress={onDecreaseProduct}
            />
            <Text style={styles.quantity}>{product.quantity}</Text>
            <IconButton
              icon="plus"
              iconColor={colors.navy}
              size={18}
              style={styles.btnQuantity}
              onPress={onIncreaseProduct}
            />
          </View>

          <IconButton
            icon="trash-can-outline"
            iconColor={colors.danger}
            size={22}
            style={styles.btnDelete}
            onPress={onDeleteProduct}
          />
        </View>
      </View>
    </View>
  );
}
