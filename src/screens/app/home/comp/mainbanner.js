/* import React from 'react';
import {
  View,
  Image,
  FlatList,
  Dimensions,
  StyleSheet,
} from 'react-native';

const { width } = Dimensions.get('window');

const DATA = [
  { id: '1', image: require('../../assets/banner1.jpg') },
  { id: '2', image: require('../../assets/banner2.jpg') },
  { id: '3', image: require('../../assets/banner3.jpg') },
];

const MainBannerCarousel = () => {
  return (
    <FlatList
      data={DATA}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingLeft: 16 }}
      renderItem={({ item }) => (
        <Image source={item.image} style={styles.banner} />
      )}
    />
  );
};

export default MainBannerCarousel;

const styles = StyleSheet.create({
  banner: {
    width: width * 0.85,
    height: 180,
    borderRadius: 16,
    marginRight: 16,
  },
}); */