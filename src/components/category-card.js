import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {FONT_FAMILY} from '../constants/font-family';
import {COLORS} from '../constants/colors';
import {useNavigation} from '@react-navigation/native';
import ImageLoader from './image-loader';

export default function CategoryCard({item}) {
  const navigation = useNavigation();
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.imageContainer}
        onPress={() =>
          navigation.navigate('VideosList', {
            catId: item.id,
            catName: item.name,
          })
        }>
        <ImageLoader image={item.image} style={styles.image} />
      </TouchableOpacity>
      <Text style={styles.title}>{item.category_name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 90,
    marginHorizontal: 5,
    marginVertical: 10,
  },
  image: {
    height: 75,
    width: 90,
  },
  imageContainer: {
    borderRadius: 5,
    overflow: 'hidden',
    elevation: 2.5,
    backgroundColor: COLORS.WHITE,
  },
  title: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.BLACK,
    textAlign: 'center',
    marginVertical: 5,
  },
});
