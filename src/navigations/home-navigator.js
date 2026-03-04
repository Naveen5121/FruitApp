import * as React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { COLORS } from '../constants/colors';
import { FONT_FAMILY } from '../constants/font-family';


import HomeScreen from '../screens/app/home/home';
const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: {
          backgroundColor: COLORS.PRIMARY,
        },
        headerTintColor: COLORS.WHITE,
      }}
    >
      {/* CATEGORY SCREEN */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown:false,
        }} 
      />

      
      

     
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 14,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    letterSpacing: 0.5,
  },
});