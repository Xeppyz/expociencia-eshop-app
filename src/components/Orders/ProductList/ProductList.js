import { View, Text, Image } from "react-native";
import { map } from "lodash";
import { fn } from "../../../utils";
import { styles } from "./ProductList.styles";

export function ProductList(props) {
  const { products } = props;

  return map(products, (product) => (
    <View key={product.id} style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.main_image.data.attributes.url }}
          style={styles.image}
        />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
          {product.title}
        </Text>
        <Text style={styles.currentPrice}>
          {fn.formatPrice(fn.calcPrice(product.price, product.discount))}
          <Text style={styles.quantity}>{"  ×  "}{product.quantity}</Text>
        </Text>
      </View>
    </View>
  ));
}
