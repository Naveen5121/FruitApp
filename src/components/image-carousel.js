import React, {useRef, useState, useEffect} from 'react';
import Carousel from 'react-native-snap-carousel';
import {View, Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../constants/colors';
import ImageLoader from './image-loader';
const {width} = Dimensions.get('window');

export default function ImageCarousel({banner}) {
  const carouselRef = useRef(null);

  const renderItem = ({item}) => {
    return (
      <>
        <View style={styles.item} key={item.id}>
          <ImageLoader image={item.image} style={styles.image} />
        </View>
        <View style={styles.dotContainer}>
          {banner.map((data, i) => (
            <View
              key={i}
              style={item.id === data.id ? styles.activeDot : styles.dot}
            />
          ))}
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <Carousel
        ref={carouselRef}
        sliderWidth={width}
        sliderHeight={width}
        itemWidth={width - 20}
        data={banner}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
        // inactiveSlideOpacity={0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    //backgroundColor: COLORS.WHITE,
    // marginHorizontal: 15,
    marginBottom: 5,
  },

  item: {
    width: width - 20,
    height: 190,
    marginVertical: 10,
    elevation: 3,
    borderWidth: 0,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
  },

  imageContainer: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderRadius: 5,
  },

  image: {
    resizeMode: 'stretch',
    width: width - 20,
    height: 190,
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeDot: {
    height: 7,
    width: 7,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 7,
    marginHorizontal: 2.5,
  },

  dot: {
    height: 5,
    width: 5,
    backgroundColor: COLORS.GREY,
    borderRadius: 6,
    marginHorizontal: 2.5,
  },
});
