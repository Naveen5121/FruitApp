import * as React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS } from '../constants/colors';
import { FONT_FAMILY } from '../constants/font-family';
import ProfileScreen from '../screens/app/profile/profile-screen';
import HomeScreen from '../screens/app/home/home';
import Category from '../screens/app/categories/category';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: COLORS.PRIMARY,
        tabBarInactiveTintColor: COLORS.LIGHT_GREY,

        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 2,
          marginTop: -5,
          fontFamily: FONT_FAMILY.primary,
        },

        tabBarIcon: ({ focused }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === 'Categories') {
            iconName = focused ? 'grid' : 'grid';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'user' : 'user';
          }

          return (
            <Feather
              name={iconName}
              size={30}
              color={focused ? '#0B5D3B' : COLORS.LIGHT_GREY}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />

      <Tab.Screen
        name="Categories"
        component={Category}
        options={{ tabBarLabel: 'Category' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}