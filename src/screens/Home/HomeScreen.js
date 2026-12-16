import { useState, useEffect } from "react";
import Toast from "react-native-root-toast";
import { homeBannerCtrl, productCtrl } from "../../api";
import { Layout } from "../../layouts";
import {
  ProductBanners,
  GridProducts,
  LoadingScreen,
  EmptyState,
} from "../../components/Shared";

export function HomeScreen() {
  const [banners, setBanners] = useState(null);
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    setError(false);
    getBanners();
    getProducts();
  };

  const getBanners = async () => {
    try {
      const response = await homeBannerCtrl.getAll();
      setBanners(response?.data || null);
    } catch (error) {
      Toast.show("Error al obtener los banners", {
        position: Toast.positions.CENTER,
      });
    }
  };

  const getProducts = async () => {
    try {
      const response = await productCtrl.getLatestPublished(100);
      setProducts(response?.data || []);
    } catch (error) {
      setError(true);
    }
  };

  return (
    <Layout.Basic>
      {error ? (
        <EmptyState
          icon="wifi-off"
          title="No pudimos cargar los productos"
          text="Revisa tu conexión e inténtalo de nuevo."
          actionLabel="Reintentar"
          onAction={load}
        />
      ) : !products ? (
        <LoadingScreen text="Cargando productos" />
      ) : (
        <>
          {banners && <ProductBanners banners={banners} />}
          {products.length === 0 ? (
            <EmptyState
              icon="package-variant-closed"
              title="Aún no hay productos"
              text="Vuelve pronto: estamos preparando el catálogo."
            />
          ) : (
            <GridProducts
              title="Nuevos productos"
              products={products}
              filterable
            />
          )}
        </>
      )}
    </Layout.Basic>
  );
}
