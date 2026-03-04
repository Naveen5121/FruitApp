import {DrawerActions, useNavigation} from '@react-navigation/native';
import React from 'react';
import {StyleSheet, TouchableOpacity, Image, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import {CartContext} from '../../cart-context';
import {Badge} from 'react-native-elements';
import {useGlobal} from 'reactn';

const GradientBackground = () => (
  <LinearGradient
    colors={[COLORS.PRIMARY, COLORS.SECONDARY]}
    style={StyleSheet.absoluteFill}
    start={{x: 0, y: 0}}
    end={{x: 1, y: 0}}
  />
);

const DrawerMenu = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      // style={styles.circleContainer}
      onPress={() => {
        navigation.dispatch(DrawerActions.toggleDrawer());
      }}>
      <Feather name="menu" color={COLORS.WHITE} size={22} />
    </TouchableOpacity>
  );
};

const CartIcon = () => {
  const navigation = useNavigation();
  const {cartCount} = React.useContext(CartContext);
  return (
    <TouchableOpacity
      style={{marginLeft: 15}}
      onPress={() => {
        navigation.navigate('CartScreen');
      }}>
      <Ionicons name="cart-outline" color={COLORS.WHITE} size={22} />

      {cartCount >= 1 && (
        <Badge
          status="error"
          containerStyle={{
            position: 'absolute',
            right: -10,
            top: -5,
          }}
          value={cartCount}
        />
      )}
    </TouchableOpacity>
  );
};

const WishlistIcon = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={{marginLeft: 15}}
      onPress={() => {
        navigation.navigate('Wishlist');
      }}>
      <Ionicons name="heart-outline" color={COLORS.WHITE} size={22} />
    </TouchableOpacity>
  );
};

const GoBack = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Ionicons name="chevron-back-outline" color={COLORS.WHITE} size={24} />
    </TouchableOpacity>
  );
};

const LogoutIcon = () => {
  const [_, setAuth] = useGlobal('authenticate');

  const logoutUser = async () => {
    try {
      setAuth(false);
      AsyncStorage.removeItem('userId');
      AsyncStorage.removeItem('accessToken');
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <TouchableOpacity
      //  style={styles.box}
      onPress={() => logoutUser()}>
      <Ionicons name="log-out" color={COLORS.WHITE} size={22} />
    </TouchableOpacity>
  );
};

const GoToBack = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.iconStyleLeft}
      onPress={() => navigation.goBack()}>
      <Ionicons name="chevron-back-outline" color={COLORS.WHITE} size={24} />
    </TouchableOpacity>
  );
};

export {
  GradientBackground,
  DrawerMenu,
  GoBack,
  CartIcon,
  GoToBack,
  WishlistIcon,
  LogoutIcon,
};

const styles = StyleSheet.create({
  iconStyleLeft: {marginLeft: 15},

  circleContainer: {
    //  marginLeft: 15,
    height: 35,
    width: 35,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyleRight: {marginRight: 15},
  back: {height: 16, width: 15, marginLeft: 20},
  filter: {height: 17.5, width: 17.5, marginRight: 15, resizeMode: 'stretch'},
  text: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 15,
    color: COLORS.WHITE,
    marginLeft: 5,
  },

  cartCountContainer: {
    position: 'absolute',
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    height: 15,
    width: 15,
    alignItems: 'center',
    justifyContent: 'center',
    top: -5,
    right: -5,
  },

  cartCount: {
    fontSize: 9,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.PRIMARY,
  },
});
