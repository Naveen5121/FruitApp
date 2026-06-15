import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
//import SplashScreen from 'react-native-splash-screen';
import AppNavigator from './src/navigations/app-navigator';
import { COLORS } from './src/constants/colors';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {

  

  return (
    <SafeAreaProvider>

      <AppNavigator />
      
    </SafeAreaProvider>
  );
}