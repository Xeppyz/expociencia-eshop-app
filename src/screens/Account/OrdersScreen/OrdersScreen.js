import { useState, useCallback } from "react";
import { View, Text } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { size } from "lodash";
import Toast from "react-native-root-toast";
import { orderCtrl } from "../../../api";
import { useAuth } from "../../../hooks";
import { Layout } from "../../../layouts";
import { LoadingScreen, EmptyState } from "../../../components/Shared";
import { OrderList } from "../../../components/Orders";
import { screensName } from "../../../utils";
import { styles } from "./OrdersScreen.styles";

export function OrdersScreen() {
  const [orders, setOrders] = useState(null);
  const { user } = useAuth();
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      getOrders();
    }, [])
  );

  const getOrders = async () => {
    try {
      const response = await orderCtrl.getAll(user.id);
      setOrders(response.data);
    } catch (error) {
      Toast.show("Error al obtener los pedidos", {
        position: Toast.positions.CENTER,
      });
    }
  };

  return (
    <Layout.Basic hideSearch>
      <View style={styles.container}>
        {!orders ? (
          <LoadingScreen text="Cargando pedidos" />
        ) : size(orders) === 0 ? (
          <EmptyState
            icon="package-variant"
            title="Todavía no tienes pedidos"
            text="Cuando compres algo, lo verás aquí."
            actionLabel="Ir al catálogo"
            onAction={() => navigation.navigate(screensName.home.root)}
          />
        ) : (
          <>
            <Text style={styles.title}>Mis pedidos</Text>
            <OrderList orders={orders} />
          </>
        )}
      </View>
    </Layout.Basic>
  );
}
