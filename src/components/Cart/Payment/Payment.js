import { View, Text } from "react-native";
import { TextInput, Button, HelperText } from "react-native-paper";
import { useFormik } from "formik";
import Toast from "react-native-root-toast";
import { useNavigation } from "@react-navigation/native";
import { orderCtrl } from "../../../api";
import { useAuth, useCart } from "../../../hooks";
import { ENV, fn, screensName } from "../../../utils";
import { globalStyles } from "../../../styles";
import { initialValues, validationSchema } from "./Payment.form";
import { styles } from "./Payment.styles";

const stripe = ENV.PAYMENT_DEMO
  ? null
  : require("stripe-client")(ENV.STRIPE.PUBLISHEBLE_KEY);

export function Payment(props) {
  const { totalPayment, selectedAddress, products } = props;
  const navigation = useNavigation();
  const { user } = useAuth();
  const { emptyCart } = useCart();

  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: validationSchema(),
    validateOnChange: false,
    onSubmit: async (formValue) => {
      try {
        let tokenId = "demo";
        if (!ENV.PAYMENT_DEMO) {
          const result = await stripe.createToken({ card: formValue });

          if (result?.error) {
            Toast.show(result.error.message, {
              position: Toast.positions.CENTER,
            });
            return;
          }
          tokenId = result.id;
        }

        const response = await orderCtrl.payment(
          tokenId,
          user.id,
          products,
          selectedAddress
        );
        if (response.status !== 200) throw new Error("Error al crear el pedido");

        const order = await response.json();

        await emptyCart();
        navigation.navigate(screensName.account.root, {
          screen: screensName.account.order,
          params: { id: order.id, isNew: true },
        });
      } catch (error) {
        Toast.show(
          "No se pudo completar el pago. Revisa los datos de la tarjeta e inténtalo de nuevo.",
          { position: Toast.positions.CENTER }
        );
      }
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forma de pago</Text>
      <View style={styles.testNote}>
        <Text style={styles.testNoteText}>
          {ENV.PAYMENT_DEMO
            ? "Modo demostración: no se realiza ningún cobro real. Escribe datos de ejemplo (tarjeta 4242 4242 4242 4242, una fecha futura y cualquier CVC)."
            : "Modo de prueba: usa la tarjeta 4242 4242 4242 4242, una fecha futura y cualquier CVC. No se hace ningún cobro real."}
        </Text>
      </View>

      <TextInput
        mode="outlined"
        label="Nombre del titular"
        style={globalStyles.form.input}
        onChangeText={(text) => formik.setFieldValue("name", text)}
        value={formik.values.name}
        error={!!formik.errors.name}
      />
      <TextInput
        mode="outlined"
        label="Número de tarjeta"
        keyboardType="number-pad"
        maxLength={16}
        style={globalStyles.form.input}
        onChangeText={(text) => formik.setFieldValue("number", text)}
        value={formik.values.number}
        error={!!formik.errors.number}
      />

      <View style={styles.inputGroup}>
        <View style={styles.viewMonthYearInputs}>
          <TextInput
            mode="outlined"
            label="Mes"
            placeholder="MM"
            keyboardType="number-pad"
            maxLength={2}
            style={styles.inputDate}
            onChangeText={(text) => formik.setFieldValue("exp_month", text)}
            value={formik.values.exp_month}
            error={!!formik.errors.exp_month}
          />
          <TextInput
            mode="outlined"
            label="Año"
            placeholder="AA"
            keyboardType="number-pad"
            maxLength={2}
            style={styles.inputDate}
            onChangeText={(text) => formik.setFieldValue("exp_year", text)}
            value={formik.values.exp_year}
            error={!!formik.errors.exp_year}
          />
        </View>
        <TextInput
          mode="outlined"
          label="CVV/CVC"
          keyboardType="number-pad"
          maxLength={3}
          style={styles.inputCvc}
          onChangeText={(text) => formik.setFieldValue("cvc", text)}
          value={formik.values.cvc}
          error={!!formik.errors.cvc}
        />
      </View>

      {Object.keys(formik.errors).length > 0 && (
        <HelperText type="error" visible>
          Revisa los datos de la tarjeta: faltan campos o no son válidos.
        </HelperText>
      )}

      <Button
        mode="contained"
        icon="lock-outline"
        contentStyle={styles.btnContent}
        labelStyle={styles.btnText}
        style={styles.btn}
        onPress={formik.handleSubmit}
        loading={formik.isSubmitting}
        disabled={formik.isSubmitting}
      >
        Pagar {totalPayment ? fn.formatPrice(totalPayment) : ""}
      </Button>
    </View>
  );
}
