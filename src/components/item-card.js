import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Ionicons from 'react-native-vector-icons/Ionicons';
var {width, height} = Dimensions.get('window');
import {useNavigation} from '@react-navigation/native';
import ImageLoader from './image-loader';

export default function ItemCard({item}) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProductDetails', item.product_id)}
      style={styles.card}>
      <ImageLoader image={item.image[0]} style={styles.image} />

      <View style={{padding: 0}}>
        <Text numberOfLines={1} style={styles.productName}>
          {item.name}
        </Text>
        <View style={{flexDirection: 'row', marginVertical: 2}}>
          <Text style={styles.price}>
            ₹{item.salerate} <Text style={styles.mrp}>₹{item.mrp}</Text>
          </Text>
          <Text numberOfLines={1} style={styles.qty}>
            {item.weight}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    height: width / 3.5,
    width: width / 2 - 50,
    marginVertical: 10,
    alignSelf: 'center',
    resizeMode: 'contain',
  },

  productName: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.BLACK,
  },
  qty: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.PRIMARY,
    color: COLORS.GREY,
  },

  price: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.PRIMARY,
    flex: 1,
  },

  mrp: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'line-through',
  },

  card: {
    width: width / 2,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    padding: 7.5,
    borderWidth: 0.5,
    borderColor: COLORS.EXTRALIGHT_GREY,
  },

  wishlist: {
    backgroundColor: COLORS.WHITE,

    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    position: 'absolute',
    right: 10,
    top: 10,
  },
});
