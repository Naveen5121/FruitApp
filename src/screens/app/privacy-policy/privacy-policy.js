import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

export default function PrivacyPolicy({ navigation }) {
  // ✅ STATIC PRIVACY POLICY TEXT
  const privacyPolicy = {
    privacy_policy: `Your privacy is important to us. This policy explains how we collect, use, and protect your personal information when you use our app. By continuing to use the app, you agree to the terms of this privacy policy.`
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.WHITE }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Privacy Policy</Text>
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
          <Text style={styles.info}>{privacyPolicy.privacy_policy}</Text>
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
    color: COLORS.WHITE,
  },
  card: {
    backgroundColor: '#fdf4ec',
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