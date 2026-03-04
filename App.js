import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
//import SplashScreen from 'react-native-splash-screen';
import AppNavigator from './src/navigations/app-navigator';
import { COLORS } from './src/constants/colors';
import FloatingCartWidget from './src/components/FloatingCartWidget';

export default function App() {

  

  return (
    <>
      <StatusBar
        translucent
        backgroundColor={COLORS.WHITE}
        barStyle="dark-content"
      />

      <AppNavigator />
      
    </>
  );
}