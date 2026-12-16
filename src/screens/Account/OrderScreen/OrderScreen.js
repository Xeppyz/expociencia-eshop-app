import { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { Avatar, Button } from "react-native-paper";
import Toast from "react-native-root-toast";
import { useNavigation } from "@react-navigation/native";
import { DateTime } from "luxon";
import { orderCtrl } from "../../../api";
import { Layout } from "../../../layouts";
import { LoadingScreen, Separator } from "../../../components/Shared";
import { ProductList, Address } from "../../../components/Orders";
import { fn, screensName } from "../../../utils";
import { colors } from "../../../styles";
import { styles } from "./OrderScreen.styles";

export function OrderScreen(props) {
  const {
    route: { params },
  } = props;
  const [order, setOrder] = useState(null);
  const navigation = useNavigation();
  const orderId = params?.id;
  const isNew = !!params?.isNew;

  useEffect(() => {
    if (!orderId) return;
    navigation.setOptions({ title: `Pedido #${orderId}` });
    getOrder();
  }, [orderId]);

  const getOrder = async () => {
    try {
      const response = await orderCtrl.getById(orderId);
      setOrder(response);
    } catch (error) {
      Toast.show("Error al obtener el pedido", {
        position: Toast.positions.CENTER,
      });
    }
  };

  const goToCatalog = () => navigation.navigate(screensName.home.root);
  const goToOrders = () => navigation.navigate(screensName.account.orders);

  return (
    <Layout.Basic hideSearch>
      <View style={styles.container}>
        {isNew && (
          <View style={styles.success}>
            <Avatar.Icon
              icon="check"
              size={64}
              color="#fff"
              style={{ backgroundColor: colors.success }}
            />
            <Text style={styles.successTitle}>¡Pedido realizado con éxito!</Text>
            <Text style={styles.successText}>
              Gracias por tu compra. Guardamos tu pedido y lo enviaremos a la
              dirección indicada.
            </Text>
            <View style={styles.successActions}>
              <Button mode="contained" onPress={goToCatalog}>
                Seguir comprando
              </Button>
              <Button mode="outlined" onPress={goToOrders}>
                Ver mis pedidos
              </Button>
            </View>
          </View>
        )}

        {!order ? (
          <LoadingScreen text="Cargando pedido" />
        ) : (
          <View>
            <View style={styles.summary}>
              <View>
                <Text style={styles.summaryLabel}>Pedido</Text>
                <Text style={styles.summaryValue}>#{orderId}</Text>
              </View>
              {order.createdAt && (
                <View>
                  <Text style={styles.summaryLabel}>Fecha</Text>
                  <Text style={styles.summaryValue}>
                    {DateTime.fromISO(order.createdAt, {
                      locale: "es",
                    }).toFormat("dd/MM/yyyy")}
                  </Text>
                </View>
              )}
              <View>
                <Text style={styles.summaryLabel}>Total</Text>
                <Text style={[styles.summaryValue, styles.summaryTotal]}>
                  {fn.formatPrice(order.totalPayment)}
                </Text>
              </View>
            </View>

            <Separator height={20} />
            <Text style={styles.title}>Productos</Text>
            <ProductList products={order.products} />
            <Separator height={30} />
            <Text style={styles.title}>Dirección de envío</Text>
            <Separator height={10} />
            <Address address={order.addressShipping.attributes} />
          </View>
        )}
      </View>
    </Layout.Basic>
  );
}
