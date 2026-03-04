import React from 'react';
import {ActivityIndicator} from 'react-native';
import {StyleSheet, TouchableOpacity, Text, View} from 'react-native';

import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';

export default function CenterBtn(props) {
  return (
    <View style={{marginVertical: props.marginVertical, alignItems: 'center'}}>
      <TouchableOpacity
        style={styles.btnShadow}
        disabled={props.disabled}
        onPress={props.onPress}>
        <View style={styles.btn}>
          {props.isLoading ? (
            <>
              <ActivityIndicator
                size="small"
                color={COLORS.WHITE}
                style={{position: 'absolute'}}
              />
              <Text style={styles.btnTxtTransparent}>{props.title}</Text>
            </>
          ) : (
            <Text style={styles.btnTxt}>{props.title}</Text>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  btnShadow: {
    backgroundColor: COLORS.WHITE,
    elevation: 2.5,
    borderRadius: 40,
  },

  btn: {
    borderRadius: 40,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnTxt: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    textAlign: 'center',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  btnTxtTransparent: {
    color: 'transparent',
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    textAlign: 'center',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});
