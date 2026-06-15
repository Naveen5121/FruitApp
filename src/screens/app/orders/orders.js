import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

export default function OrdersHistory({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Orders History</Text>

        <View style={{ width: 22 }} />
      </View>

      {/* BODY */}
      <View style={styles.content}>
        <Text style={styles.emptyText}>No orders done yet.</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('BottomTabs')}
        >
          <Text style={styles.buttonText}>Browse Products</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECEBE4',
  },

  header: {
    backgroundColor: '#1E4D3B',
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginTop:50,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: FONT_FAMILY?.primaryMedium,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  emptyText: {
    fontSize: 16,
    marginBottom: 30,
    color: '#000',
    fontFamily: FONT_FAMILY?.primaryMedium,
  },

  button: {
    backgroundColor: '#128A43',
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    elevation: 3,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONT_FAMILY?.primaryMedium,
  },
});