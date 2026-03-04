import React from 'react';
import {View, TextInput, StyleSheet, Text} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';

export default function InputBox(props) {
  return (
    <>
      <Text style={styles.label}>{props.placeholder}</Text>
      <View style={styles.container}>
        <TextInput
          placeholderTextColor={COLORS.GREY}
          style={styles.input}
          secureTextEntry={props.secureTextEntry}
          defaultValue={props.defaultValue}
          onChangeText={props.onChangeText}
          keyboardType={props.keyboardType}
          editable={props.editable}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    justifyContent: 'center',
    marginTop: 5,
  },

  input: {
    fontFamily: FONT_FAMILY.PRIMARY,
    fontSize: 12,

    backgroundColor: '#F9F9F9',
    borderRadius: 5,
    color: COLORS.BLACK,
    borderWidth: 0.5,
    borderColor: COLORS.EXTRALIGHT_GREY,
    paddingHorizontal: 10,
  },

  label: {
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    fontSize: 11,
    color: COLORS.GREY,
  },
});
