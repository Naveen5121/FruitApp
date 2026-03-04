import React, {useRef, useState, useEffect} from 'react';
import Carousel from 'react-native-snap-carousel';
import {View, Dimensions, StyleSheet, Image} from 'react-native';
import {COLORS} from '../constants/colors';
import ImageLoader from './image-loader';
const {width, height} = Dimensions.get('window');

export default function ImageCarousel({banner}) {
  const carouselRef = useRef(null);

  const renderItem = ({item}) => {
    return (
      <View style={styles.item} key={item.id}>
        <View resizeMode="stretch" style={styles.imageContainer}>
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
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Carousel
        ref={carouselRef}
        sliderWidth={width}
        sliderHeight={width}
        itemWidth={width - 60}
        data={banner}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    marginTop: 20,
    marginBottom: 12.5,
  },
  item: {
    width: width - 60,
    backgroundColor: COLORS.WHITE,
  },

  image: {
    resizeMode: 'stretch',
    width: width - 60,
    height: 180,
    padding: 10,
    justifyContent: 'flex-end',
  },

  imageContainer: {
    elevation: 3,
    borderWidth: 0,
    overflow: 'hidden',
    borderRadius: 15,
    backgroundColor: COLORS.WHITE,
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
    marginTop: 10,
  },
  activeDot: {
    height: 8,
    width: 8,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 7,
    marginHorizontal: 2.5,
  },
  dot: {
    height: 8,
    width: 8,
    borderColor: COLORS.PRIMARY,
    borderRadius: 6,
    marginHorizontal: 2.5,
    borderWidth: 1,
  },
});
