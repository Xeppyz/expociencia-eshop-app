# Expociencia e-Shop — App (Expo / React Native)

App de tienda en línea hecha con **Expo SDK 48 + React Native 0.71**. Funciona en celular (Expo Go),
emulador de Android y **web**. El backend está en el repo
[expociencia-eshop-api](https://github.com/Xeppyz/expociencia-eshop-api).

Flujo completo: catálogo → favoritos → carrito → dirección → pago → pedido.

## Requisitos
- Node 18 (recomendado) y npm
- Backend corriendo en el puerto 1337 (ver el README del backend)

## Puesta en marcha
```bash
npm install --legacy-peer-deps
npx expo start --web        # web en http://localhost:19006
npx expo start              # celular (Expo Go) o emulador (tecla "a")
```

La dirección del servidor se detecta sola ([src/utils/constants.js](src/utils/constants.js)):
- Web: el mismo host de la página, puerto 1337.
- Emulador de Android: `10.0.2.2:1337`.
- Celular real: la IP del PC que sirve Expo (el celular y el PC deben estar en la misma red Wi‑Fi).

Para fijarla a mano, cambia `SERVER_URL_OVERRIDE` en ese archivo.

## Pagos
`PAYMENT_DEMO: true` (por defecto) → **modo demostración**: no se usa Stripe ni se cobra nada; el pedido se crea igual.
Para Stripe en modo prueba: `PAYMENT_DEMO: false`, tu `pk_test_...` en `STRIPE.PUBLISHEBLE_KEY` y la
`sk_test_...` en el `.env` del backend. Tarjeta de prueba: `4242 4242 4242 4242`, fecha futura, cualquier CVC.

## Ajustes hechos sobre el proyecto original
- Diseño moderno y limpio (tema en `src/styles/theme.js`), layout en columna en la web.
- Catálogo con orden (recientes / precio) y filtros (ofertas, etiquetas); estados vacíos y de error.
- Pantalla de "pedido realizado", avisos (toasts) y botones con estado de carga.
- Carrito con resumen (subtotal, envío, total).
- Correcciones: navegación tras el pago, banner que abría otro producto, "0" suelto sin descuento,
  confirmaciones en web, URLs de imágenes del servidor, textos y ortografía.
- Modo demostración de pago y detección automática de la URL del servidor.
