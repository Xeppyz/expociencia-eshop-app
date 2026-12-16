import { Platform } from "react-native";
import Constants from "expo-constants";

// Direccion del servidor Strapi (puerto 1337). Si necesitas fijarla a mano
// (por ejemplo un servidor en la nube), pon aqui la URL completa.
const SERVER_URL_OVERRIDE = null;

// Se detecta sola para no depender de una IP escrita en el codigo:
// - web: el mismo host desde el que se abrio la pagina
// - celular real: la IP del PC que sirve la app con Expo
// - emulador de Android: 10.0.2.2 (el PC visto desde el emulador)
function getServerUrl() {
  if (SERVER_URL_OVERRIDE) return SERVER_URL_OVERRIDE;

  if (Platform.OS === "web") {
    return `http://${window.location.hostname}:1337`;
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest?.debuggerHost ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    "";
  const host = hostUri.split(":")[0];

  if (!host || host === "localhost" || host === "127.0.0.1") {
    return Platform.OS === "android"
      ? "http://10.0.2.2:1337"
      : "http://localhost:1337";
  }
  return `http://${host}:1337`;
}

const SERVER_URL = getServerUrl();

export const ENV = {
  SERVER_URL,
  API_URL: `${SERVER_URL}/api`,
  ENDPOINTS: {
    REGISTER: "auth/local/register",
    LOGIN: "auth/local",
    USERS_ME: "users/me",
    USERS: "users",
    ADDRESSES: "addresses",
    HOME_BANNERS: "home-banners",
    PRODUCTS: "products",
    WISHLIST: "wishlists",
    PAYMENT_ORDER: "payment-order",
    ORDERS: "orders",
  },
  STORAGE: {
    TOKEN: "token",
    SEARCH_HISTORY: "search-history",
    CART: "cart",
  },
  // true = modo demostracion: la app no usa Stripe y el backend (sin
  // STRIPE_SECRET_KEY en su .env) crea el pedido sin cobrar nada.
  // Para cobro real de prueba: poner false y usar tus llaves de Stripe.
  PAYMENT_DEMO: true,
  STRIPE: {
    PUBLISHEBLE_KEY: "" /* pega aqui tu pk_test_... si pones PAYMENT_DEMO en false */,
  },
};
