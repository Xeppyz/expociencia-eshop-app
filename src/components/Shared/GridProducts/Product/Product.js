import { View, Text, Image, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { fn, screensName } from "../../../../utils";
import { styles } from "./Product.styles";

export function Product(props) {
  const { product } = props;
  const navigation = useNavigation();
  const mainImage = product.main_image.data.attributes.url;
  const hasDiscount = product.discount > 0;

  const goToProduct = () => {
    navigation.navigate(screensName.home.product, { productId: product.id });
  };

  return (
    <Pressable
      onPress={goToProduct}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: mainImage }} style={styles.image} />
          {hasDiscount && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>-{product.discount}%</Text>
            </View>
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
            {product.title}
          </Text>
          <View style={styles.prices}>
            <Text style={styles.price}>
              {fn.formatPrice(fn.calcPrice(product.price, product.discount))}
            </Text>
            {hasDiscount && (
              <Text style={styles.oldPrice}>{fn.formatPrice(product.price)}</Text>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
