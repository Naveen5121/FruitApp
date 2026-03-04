import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabNavigator from './bottom-tab-navigator';
import { COLORS } from '../constants/colors';
import { FONT_FAMILY } from '../constants/font-family';
import Category from '../screens/app/categories/category';
import TermsConditions from '../screens/app/terms-conditions/terms-conditions'
import PrivacyPolicy from '../screens/app/privacy-policy/privacy-policy'
import AboutUs from '../screens/app/about-us/about-us'
import AddShippingAddress from '../screens/app/account/shipping-address/add-shipping-address/add-shipping-address';
import ViewShippingAddress from '../screens/app/account/shipping-address/view-shipping-address/view-shipping-address';
import ProductScreen from '../screens/app/product/product';
import CartScreen from '../screens/app/cart/cart';
import PaymentScreen from '../screens/app/checkout/checkout';
import OrderSuccessScreen from '../screens/app/checkout/orderSuccess';
import LoginScreen from '../screens/auth/login';
import OtpScreen from '../screens/auth/otp';

import ProfileInformation from '../screens/app/profile/profileInfo';
import OrdersHistory from '../screens/app/orders/orders';


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName='Login'
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          animationDuration: 250,
        }}
      >

        <Stack.Screen
        name="Login"
        component={LoginScreen}/>

        <Stack.Screen
        name="otp"
        component={OtpScreen}/>

        <Stack.Screen
        name="BottomTabs"
        component={BottomTabNavigator}
        />

        <Stack.Screen
        name="Categories"
        component={Category}/>

        <Stack.Screen
        name="TermsConditions"
        component={TermsConditions}/>

        <Stack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicy}/>

        <Stack.Screen
        name="AboutUs"
        component={AboutUs}/>

        <Stack.Screen
        name="AddShippingAddress"
        component={AddShippingAddress}/>

        <Stack.Screen
        name="ViewShippingAddress"
        component={ViewShippingAddress}/>

        <Stack.Screen
        name="ProductDetails"
        component={ProductScreen}/>

        <Stack.Screen
        name="Cart"
        component={CartScreen}/>

        <Stack.Screen
        name="Checkout"
        component={PaymentScreen}/>

        <Stack.Screen
        name="OrderSuccess"
        component={OrderSuccessScreen}/>

        <Stack.Screen
        name="EditProfile"
        component={ProfileInformation}/>

        <Stack.Screen
        name="OrdersHistory"
        component={OrdersHistory}/>
        

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 16,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY?.primaryMedium,
    letterSpacing: 0.5,
  },
});