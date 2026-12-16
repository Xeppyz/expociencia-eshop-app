import { useState } from "react";
import { Button } from "react-native-paper";
import Toast from "react-native-root-toast";
import { useCart } from "../../../../hooks";
import { styles } from "./Buy.styles";

export function Buy(props) {
  const { productId } = props;
  const { addCart } = useCart();
  const [loading, setLoading] = useState(false);

  const addProductCart = async () => {
    try {
      setLoading(true);
      await addCart(productId);
      Toast.show("Producto añadido al carrito", {
        position: Toast.positions.CENTER,
      });
    } catch (error) {
      Toast.show("Error al añadir el producto al carrito", {
        position: Toast.positions.CENTER,
      });
    }
    setLoading(false);
  };

  return (
    <Button
      mode="contained"
      icon="cart-plus"
      contentStyle={styles.btnBuyContent}
      labelStyle={styles.btnLabel}
      style={styles.btn}
      onPress={addProductCart}
      loading={loading}
      disabled={loading}
    >
      Añadir al carrito
    </Button>
  );
}
