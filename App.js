import { View, StyleSheet } from "react-native";
import { PaperProvider, MD3LightTheme } from "react-native-paper";
import { AuthProvider, SearchProvider, CartProvider } from "./src/contexts";
import { RootNavigation } from "./src/navigation";
import { colors } from "./src/styles";
import { MAX_WIDTH } from "./src/utils";

const theme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: "#fff",
    primaryContainer: colors.primarySoft,
    secondaryContainer: colors.primarySoft,
    surfaceVariant: colors.surface,
    onSurfaceVariant: colors.muted,
    outline: colors.border,
    background: colors.background,
  },
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <SearchProvider>
          <PaperProvider theme={theme}>
            <View style={styles.page}>
              <View style={styles.app}>
                <RootNavigation />
              </View>
            </View>
          </PaperProvider>
        </SearchProvider>
      </CartProvider>
    </AuthProvider>
  );
}

// En el telefono la app ocupa todo el ancho; en la web se centra en una
// columna de ancho maximo.
const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.page,
  },
  app: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_WIDTH,
    backgroundColor: colors.background,
  },
});
