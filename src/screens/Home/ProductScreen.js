import { useState, useEffect } from "react";
import { View } from "react-native";
import { forEach } from "lodash";
import { productCtrl } from "../../api";
import { Layout } from "../../layouts";
import { LoadingScreen, Separator } from "../../components/Shared";
import { Product } from "../../components/Product";

export function ProductScreen(props) {
  const {
    route: { params },
  } = props;
  const productId = params.productId;
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);

  useEffect(() => {
    getProduct();
  }, [productId]);

  const getProduct = async () => {
    try {
      const response = await productCtrl.getById(productId);
      setProduct({ ...response.data.attributes, id: response.data.id });

      const mainImage = response.data.attributes.main_image.data.attributes.url;
      const images = response.data.attributes.images.data;

      const arrayImages = [mainImage];
      forEach(images, (image) => {
        arrayImages.push(image.attributes.url);
      });
      setImages(arrayImages);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Layout.Basic>
        {!product ? (
          <LoadingScreen text="Cargando producto" size="large" />
        ) : (
          <>
            <Product.CarouselImages images={images} />
            <Product.Title text={product.title} />

            <View style={{ padding: 12 }}>
              <Product.Price
                price={product.price}
                discount={product.discount}
              />
              {!!product.characteristics && (
                <>
                  <Separator height={16} />
                  <Product.Characteristics text={product.characteristics} />
                </>
              )}
              <Separator height={90} />
            </View>
          </>
        )}
      </Layout.Basic>

      {product && <Product.BottomBar productId={productId} />}
    </>
  );
}
