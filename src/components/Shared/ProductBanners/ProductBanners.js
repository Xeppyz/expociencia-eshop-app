import { useState } from "react";
import { View, Image, Pressable } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { useNavigation } from "@react-navigation/native";
import { size } from "lodash";
import { screensName, contentWidth } from "../../../utils";
import { styles } from "./ProductBanners.styles";

export function ProductBanners(props) {
  const { banners } = props;
  const [bannerActive, setBannerActive] = useState(0);
  const [width, setWidth] = useState(contentWidth);
  const navigation = useNavigation();

  const goToProducto = (banner) => {
    // El banner apunta a un producto; si no tiene, no hace nada.
    const productId = banner.attributes.product?.data?.id;
    if (productId) {
      navigation.navigate(screensName.home.product, { productId });
    }
  };

  const renderItem = ({ item }) => {
    const urlImage = item.attributes.banner.data.attributes.url;

    return (
      <Pressable onPress={() => goToProducto(item)} style={styles.item}>
        <Image source={{ uri: urlImage }} style={styles.carousel} />
      </Pressable>
    );
  };

  return (
    <View
      style={styles.container}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      <Carousel
        layout="default"
        data={banners}
        sliderWidth={width}
        itemWidth={width}
        renderItem={renderItem}
        onSnapToItem={(index) => setBannerActive(index)}
      />
      {size(banners) > 1 && (
        <Pagination
          dotsLength={size(banners)}
          activeDotIndex={bannerActive}
          inactiveDotOpacity={0.4}
          inactiveDotScale={0.8}
          containerStyle={styles.dotsContainer}
          dotStyle={styles.dot}
          inactiveDotStyle={styles.dot}
        />
      )}
    </View>
  );
}
