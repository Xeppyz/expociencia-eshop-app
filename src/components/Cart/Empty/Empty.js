import { useNavigation } from "@react-navigation/native";
import { EmptyState } from "../../Shared";
import { screensName } from "../../../utils";

export function Empty() {
  const navigation = useNavigation();

  return (
    <EmptyState
      icon="cart-outline"
      title="Tu carrito está vacío"
      text="Añade productos desde el catálogo para empezar tu compra."
      actionLabel="Ver productos"
      onAction={() => navigation.navigate(screensName.home.root)}
    />
  );
}
