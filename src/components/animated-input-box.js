import React from 'react';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import {TextInput} from 'react-native-paper';
import {View, StyleSheet} from 'react-native';

export default function AnimatedInputBox(props) {
  return (
    <View style={styles.container}>
      <TextInput
        label={props.placeholder}
        value={props.defaultValue}
        onChangeText={props.onChangeText}
        keyboardType={props.keyboardType}
        secureTextEntry={props.secureTextEntry}
        editable={props.editable}
        theme={{
          colors: {
            placeholder: '#828282',
            text: COLORS.BLACK,
            primary: COLORS.PRIMARY,
            underlineColor: 'transparent',
            background: '#003489',
          },
          fonts: {
            regular: {
              fontFamily: FONT_FAMILY.PRIMARY,
            },
          },
        }}
        underlineColor="transparent"
        style={{
          backgroundColor: COLORS.WHITE,
          fontSize: 13,
          height: 60,
          elevation: 2,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
});
