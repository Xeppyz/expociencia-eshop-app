import { Dimensions } from "react-native";

// Ancho maximo de la app. En el telefono ocupa toda la pantalla; en la web se
// centra como una columna para que no se estire en pantallas grandes.
export const MAX_WIDTH = 560;
export const contentWidth = Math.min(Dimensions.get("window").width, MAX_WIDTH);
