import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

export default function TermsConditions({ navigation }) {
  // ✅ STATIC TERMS & CONDITIONS TEXT
  const tc = {
    terms_conditions: `Welcome to our app! These terms and conditions outline the rules and regulations for the use of our application. By accessing this app we assume you accept these terms and conditions. Do not continue to use the app if you do not agree to all of the terms stated on this page.`
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.WHITE }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Terms & Conditions</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>

      {/* BODY */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 30, paddingHorizontal: 18 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.info}>{tc.terms_conditions}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1E4D3B',
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginTop:45,
  },
  screenTitle: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 20,
    color: 'white',
  },
  card: {
    backgroundColor: '#fdf4ec', // styled like a profile card
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
  },
  info: {
    fontFamily: FONT_FAMILY.PRIMARY,
    fontSize: 15.5,
    color: COLORS.BLACK,
    lineHeight: 24,
  },
});