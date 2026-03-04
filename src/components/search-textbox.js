import React from 'react';
import {View, Text, TextInput, StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
var {width} = Dimensions.get('window');
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function SearchTextbox({...props}) {
  return (
    <View style={styles.shadowTxtboxContainer}>
      <Ionicons name="search" size={16} style={styles.searchIcon} />
      <TextInput
        style={styles.borderTxtbox}
        placeholderTextColor={COLORS.LIGHT_GREY}
        placeholder={props.placeholder}
        defaultValue={props.defaultValue}
        onChangeText={props.onChangeText}
        onSubmitEditing={props.onSubmitEditing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchIcon: {
    position: 'absolute',
    left: 20,
    color: COLORS.LIGHT_GREY,
  },
  shadowTxtboxContainer: {
    height: 50,
    width: width,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    shadowRadius: 20,
    elevation: 3,
    justifyContent: 'center',
  },

  txtboxTitle: {
    color: '#C4CBCF',
    position: 'absolute',
    top: 5,
    left: 10,
  },
  borderTxtbox: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primary,
    marginLeft: 30,
    color: COLORS.BLACK,
  },
});
