import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  AccountScreen,
  ChangeNameScreen,
  ChangeEmailScreen,
  ChangeUsernameScreen,
  ChangePasswordScreen,
  AddressesScreen,
  AddEditAddressScreen,
  OrdersScreen,
  OrderScreen,
} from "../../screens/Account";
import { screensName } from "../../utils";
import { colors } from "../../styles";

const Stack = createNativeStackNavigator();

export function AccountStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: "#fff",
        headerStyle: { backgroundColor: "#14224a" },
        cardStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name={screensName.account.account}
        component={AccountScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={screensName.account.changeName}
        component={ChangeNameScreen}
        options={{ title: "Cambiar nombre y apellidos" }}
      />
      <Stack.Screen
        name={screensName.account.changeEmail}
        component={ChangeEmailScreen}
        options={{ title: "Cambiar correo electrónico" }}
      />
      <Stack.Screen
        name={screensName.account.changeUsername}
        component={ChangeUsernameScreen}
        options={{ title: "Cambiar nombre de usuario" }}
      />
      <Stack.Screen
        name={screensName.account.changePassword}
        component={ChangePasswordScreen}
        options={{ title: "Cambiar contraseña" }}
      />

      <Stack.Screen
        name={screensName.account.addresses}
        component={AddressesScreen}
        options={{ title: "Mis direcciones" }}
      />
      <Stack.Screen
        name={screensName.account.addEditAddress}
        component={AddEditAddressScreen}
      />

      <Stack.Screen
        name={screensName.account.orders}
        component={OrdersScreen}
        options={{ title: "Mis pedidos" }}
      />
      <Stack.Screen
        name={screensName.account.order}
        component={OrderScreen}
        options={{ title: "", presentation: "modal" }}
      />
    </Stack.Navigator>
  );
}
