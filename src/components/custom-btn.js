import React from 'react';
import {ActivityIndicator} from 'react-native';
import {StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';

export default function CustomBtn(props) {
  return (
    <View style={{marginVertical: props.marginVertical}}>
      <TouchableOpacity style={styles.btnShadow} onPress={props.onPress}>
        <View style={styles.gradientBtn}>
          {props.isLoading ? (
            <ActivityIndicator size="small" color={COLORS.BLACK} />
          ) : (
            <Text style={styles.gradientBtnTxt}>{props.title}</Text>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  btnShadow: {
    backgroundColor: COLORS.WHITE,
    elevation: 5,
    borderRadius: 10,
  },

  gradientBtn: {
    borderRadius: 10,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  gradientBtnTxt: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY_SEMI_BOLD,
    textAlign: 'center',
    marginTop: 2,
    // letterSpacing: 1,
  },
});
