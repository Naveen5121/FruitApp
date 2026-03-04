import React, {useRef, useState, useEffect} from 'react';
import Carousel from 'react-native-snap-carousel';
import {
  View,
  Dimensions,
  StyleSheet,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import {COLORS} from '../constants/colors';
const {width, height} = Dimensions.get('window');
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ProductImageCarousel({banner}) {
  const carouselRef = useRef(null);

  const renderItem = ({item}) => {
    return (
      <View style={styles.container}>
        <ImageBackground
          resizeMode="contain"
          source={{uri: item.image}}
          style={styles.image}
          key={item.id}>
          <View style={styles.dotContainer}>
            {banner.map((data, i) => (
              <View
                key={i}
                style={item.id === data.id ? styles.activeDot : styles.dot}
              />
            ))}
          </View>
        </ImageBackground>
      </View>
    );
  };

  return (
    <View style={{alignItems: 'center'}}>
      <Carousel
        ref={carouselRef}
        sliderWidth={width}
        sliderHeight={width}
        itemWidth={width}
        data={banner}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
        inactiveSlideOpacity={0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 5,
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 0.25,
    borderColor: COLORS.BG,
  },

  image: {
    width: width,
    height: width / 1.6,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 20,
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    height: 9,
    width: 9,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 10,
    marginHorizontal: 2.5,
  },
  dot: {
    height: 5,
    width: 5,
    backgroundColor: COLORS.EXTRALIGHT_GREY,
    borderRadius: 5,
    marginHorizontal: 2.5,
  },
});
