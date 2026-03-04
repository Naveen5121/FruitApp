import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';

const SearchInput = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.continer}>
      <TouchableOpacity
        style={styles.input}
        onPress={() => navigation.navigate('Search')}>
        <Text style={styles.text}>Search...</Text>
      </TouchableOpacity>
      <Feather
        name={'search'}
        size={17}
        color={COLORS.SECONDARY}
        style={styles.icon}
      />
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  continer: {
    justifyContent: 'center',
    backgroundColor: COLORS.PRIMARY,
    elevation: 3,
    padding: 15,
    paddingTop: 0,
  },
  input: {
    backgroundColor: COLORS.WHITE,
    height: 40,
    borderRadius: 5,
    paddingLeft: 40,
    justifyContent: 'center',
  },
  icon: {
    position: 'absolute',
    left: 30,
    top: 10,
  },

  text: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.GREY,
  },
});
