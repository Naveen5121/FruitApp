import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Ionicons from 'react-native-vector-icons/Ionicons';
var {width, height} = Dimensions.get('window');
import {useNavigation} from '@react-navigation/native';
import ImageLoader from './image-loader';

export default function ProductCard({
  item,
  manageWishlist,
  addToCart,
  isLoading,
}) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProductDetails', item.product_id)}
      style={styles.card}>
      <ImageLoader image={item.image[0]} style={styles.image} />
      <TouchableOpacity style={styles.wishlist} onPress={manageWishlist}>
        {item.is_wishlist === 1 ? (
          <Ionicons name="heart" color={'red'} size={18} />
        ) : (
          <Ionicons name="heart-outline" color={COLORS.PRIMARY} size={18} />
        )}
      </TouchableOpacity>
      <View style={{padding: 7.5}}>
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
        <TouchableOpacity style={styles.btn} onPress={addToCart}>
          {isLoading ? (
            <ActivityIndicator color={COLORS.WHITE} size={16} />
          ) : (
            <>
              <Ionicons name="cart-outline" color={COLORS.WHITE} size={15} />
              <Text style={styles.btnTxt}>Add To Cart</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  productName: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.BLACK,
  },
  qty: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primary,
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
  image: {
    height: width / 3.75,
    width: width / 2 - 20,
    marginBottom: 5,
    resizeMode: 'contain',
  },
  card: {
    width: width / 2 - 20,
    marginVertical: 5,
    marginHorizontal: 5,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    elevation: 2,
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

  btnTxt: {
    fontFamily: FONT_FAMILY.PRIMARY,
    color: COLORS.WHITE,
    fontSize: 12,
    marginLeft: 5,
  },

  btn: {
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    height: 27.5,
  },
});
