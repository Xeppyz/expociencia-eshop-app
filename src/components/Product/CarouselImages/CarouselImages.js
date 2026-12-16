import { useState } from "react";
import { View, Image } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { size } from "lodash";
import { contentWidth } from "../../../utils";
import { styles } from "./CarouselImages.styles";

export function CarouselImages(props) {
  const { images } = props;
  const [imageActive, setImageActive] = useState(0);
  const [width, setWidth] = useState(contentWidth);

  const renderItem = ({ item }) => {
    return (
      <Image
        source={{ uri: item }}
        style={[styles.image, { width, height: width * 0.85 }]}
      />
    );
  };

  return (
    <View
      style={styles.container}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      <Carousel
        layout="default"
        data={images}
        sliderWidth={width}
        itemWidth={width}
        renderItem={renderItem}
        onSnapToItem={(index) => setImageActive(index)}
      />
      {size(images) > 1 && (
        <Pagination
          dotsLength={size(images)}
          activeDotIndex={imageActive}
          inactiveDotOpacity={0.4}
          inactiveDotScale={0.8}
          containerStyle={styles.dotsContainer}
          dotStyle={styles.dot}
        />
      )}
    </View>
  );
}
