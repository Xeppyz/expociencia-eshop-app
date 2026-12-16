import { View, Text } from "react-native";
import { sumBy } from "lodash";
import { fn } from "../../../utils";
import { styles } from "./Summary.styles";

export function Summary(props) {
  const { products, totalPayment } = props;
  const units = sumBy(products, "quantity");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumen del pedido</Text>
      <View style={styles.row}>
        <Text style={styles.label}>
          Productos ({units} {units === 1 ? "unidad" : "unidades"})
        </Text>
        <Text style={styles.value}>{fn.formatPrice(totalPayment)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Envío</Text>
        <Text style={styles.free}>Gratis</Text>
      </View>
      <View style={[styles.row, styles.totalRow]}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{fn.formatPrice(totalPayment)}</Text>
      </View>
    </View>
  );
}
