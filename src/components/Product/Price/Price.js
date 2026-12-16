import { View, Text } from "react-native";
import { fn } from "../../../utils";
import { styles } from "./Price.styles";

export function Price(props) {
  const { price, discount } = props;
  const hasDiscount = discount > 0;
  const saving = (price * discount) / 100;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.currentPrice}>
          {fn.formatPrice(fn.calcPrice(price, discount))}
        </Text>
        {hasDiscount && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>-{discount}%</Text>
          </View>
        )}
      </View>

      {hasDiscount && (
        <Text style={styles.detail}>
          Antes: <Text style={styles.oldPrice}>{fn.formatPrice(price)}</Text>
          {"  ·  "}
          <Text style={styles.saving}>Ahorras {fn.formatPrice(saving)}</Text>
        </Text>
      )}
    </View>
  );
}
