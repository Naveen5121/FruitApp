import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

const CARD_BG = '#f3e4d8';
const BANNER_BG = '#0B5D3B';
const BANNER_TEXT = '#FFFFFF';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ navigation }) {
  const name = 'User';

  /* ===== INFINITE MARQUEE ===== */
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    translateX.setValue(0);

    Animated.loop(
      Animated.timing(translateX, {
        toValue: -width,
        duration: 9000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const CardRow = ({ title, icon, onPress }) => (
    <TouchableOpacity style={styles.cardRow} onPress={onPress}>
      <Feather name={icon} size={22} color={COLORS.BLACK} />
      <Text style={styles.cardText}>{title}</Text>
      <Feather name="chevron-right" size={20} color={COLORS.BLACK} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.profileIcon}>
            <Feather name="user" size={24} color={COLORS.BLACK} />
          </View>

          <View>
            <Text style={styles.greeting}>Hey there!</Text>
            <Text style={styles.username}>{name}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.viewProfileBtn}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Text style={styles.viewProfileText}>View Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.blackDivider} />

      {/* BODY */}
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 160, // space for fruit basket + marquee
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('OrdersHistory')}
          >
            <Feather name="box" size={26} color={COLORS.BLACK} />
            <Text style={styles.actionText}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('ViewShippingAddress')}
          >
            <Feather name="map-pin" size={26} color={COLORS.BLACK} />
            <Text style={styles.actionText}>Addresses</Text>
          </TouchableOpacity>
        </View>

        <CardRow
          title="About Us"
          icon="info"
          onPress={() => navigation.navigate('AboutUs')}
        />

        <CardRow
          title="Privacy Policy"
          icon="lock"
          onPress={() => navigation.navigate('PrivacyPolicy')}
        />

        <CardRow
          title="Terms & Conditions"
          icon="file-text"
          onPress={() => navigation.navigate('TermsConditions')}
        />

        <CardRow
          title="Sign Out"
          icon="log-out"
          onPress={() => navigation.navigate('Login')}
        />
      </ScrollView>

      {/* FRUIT BASKET (Fixed Above Marquee) */}
      <View style={styles.fruitBasketContainer}>
        <Text style={styles.fruitBasketText}>FRUIT BASKET 🧺</Text>
      </View>

      {/* MARQUEE */}
      <View style={styles.bannerContainer}>
        <Animated.View
          style={[
            styles.bannerTrack,
            { transform: [{ translateX }] },
          ]}
        >
          <Text style={styles.bannerText} numberOfLines={1}>
            FRESH FRUITS  ✦  BEST PRICES  ✦  SERVICES 
          </Text>
          <Text style={styles.bannerText} numberOfLines={1}>
            ✦  FAST DELIVERY  ✦  QUALITY GUARANTEED  ✦
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EFE7',
  },


  
  header: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 22,
    alignItems: 'center',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: CARD_BG,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  greeting: {
    fontFamily: FONT_FAMILY.PRIMARY,
    fontSize: 15,
    color: COLORS.GREY,
  },

  username: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 20,
    color: COLORS.BLACK,
  },

  viewProfileBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.BLACK,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  viewProfileText: {
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    fontSize: 13,
    color: COLORS.BLACK,
  },

  blackDivider: {
    height: 1.2,
    backgroundColor: COLORS.BLACK,
    marginHorizontal: 18,
  },

  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    marginTop: 20,
    marginBottom: 12,
  },

  actionCard: {
    flex: 1,
    backgroundColor: CARD_BG,
    padding: 22,
    borderRadius: 18,
    marginRight: 12,
  },

  actionText: {
    marginTop: 12,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    marginHorizontal: 18,
    marginTop: 14,
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: 18,
  },

  cardText: {
    flex: 1,
    marginLeft: 14,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
  },

  /* ===== Fruit Basket Section ===== */
  fruitBasketContainer: {
    position: 'absolute',
    bottom: 54, // just above marquee
    left: 0,
    right: 0,
    backgroundColor: '#F3EFE7',
    paddingVertical: 14,
    alignItems: 'center',
  },

  fruitBasketText: {
    fontSize: 38,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: '#1E4D3B',
    marginBottom:80,
    fontWeight:'bold',
    letterSpacing:1,
  },

  /* ===== Marquee ===== */
  bannerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 54,
    backgroundColor: BANNER_BG,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  bannerTrack: {
    flexDirection: 'row',
    width: width * 2,
  },

  bannerText: {
    width: width,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 18,
    color: BANNER_TEXT,
    textTransform: 'uppercase',
    paddingLeft: 20,
  },
});