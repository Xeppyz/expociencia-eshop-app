import { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LoginForm, RegisterForm } from "../../../components/Auth";
import logo from "../../../../assets/logo.png";
import { styles } from "./AuthScreen.styles";

export function AuthScreen() {
  const [showLogin, setShowLogin] = useState(true);

  const onShowLoginRegister = () => setShowLogin((prevState) => !prevState);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} />

        <View style={styles.card}>
          <Text style={styles.title}>
            {showLogin ? "Inicia sesión" : "Crea tu cuenta"}
          </Text>
          <Text style={styles.subtitle}>
            {showLogin
              ? "Entra para ver tu carrito, favoritos y pedidos."
              : "Regístrate gratis para empezar a comprar."}
          </Text>

          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            {showLogin ? (
              <LoginForm showRegister={onShowLoginRegister} />
            ) : (
              <RegisterForm showLogin={onShowLoginRegister} />
            )}
          </KeyboardAvoidingView>
        </View>
      </View>
    </ScrollView>
  );
}
