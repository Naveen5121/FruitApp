import React from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
var {width} = Dimensions.get('window');
import Feather from 'react-native-vector-icons/Feather';
import SelectDropdown from 'react-native-select-dropdown';

export default function DropdownPicker(props) {
  let defaultValue = props.items.find(obj => {
    return obj.value === props.defaultValue;
  });

  let disabled = props.items.length <= 0;

  return (
    <View style={styles.container}>
      <View style={{justifyContent: 'center'}}>
        <SelectDropdown
          disabled={disabled}
          data={props.items}
          defaultValue={defaultValue}
          defaultButtonText={props.placeholder}
          selectedRowStyle={{backgroundColor: COLORS.EXTRALIGHT_GREY}}
          onSelect={props.onChangeItem}
          buttonStyle={styles.buttonStyle}
          buttonTextStyle={
            defaultValue ? styles.selectedBtnTextStyle : styles.buttonTextStyle
          }
          dropdownIconPosition={'right'}
          dropdownStyle={styles.dropdownStyle}
          rowStyle={styles.rowStyle}
          rowTextStyle={styles.rowTextStyle}
          buttonTextAfterSelection={selectedItem => {
            return selectedItem.label;
          }}
          rowTextForSelection={item => {
            return item.label;
          }}
        />
        <Feather
          style={styles.icon}
          name={props.icon}
          size={18}
          color={COLORS.GREY}
        />
        <Feather
          style={styles.arrow}
          size={18}
          color={COLORS.GREY}
          name={'chevron-down'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    marginTop: 5,
    // borderWidth: 0,
    height: 50,
    borderRadius: 5,
    backgroundColor: '#F0F1F2',
    overflow: 'hidden',
  },

  buttonStyle: {
    width: width - 40,
    backgroundColor: '#F0F1F2',
    borderWidth: 0.2,
    borderColor: COLORS.EXTRALIGHT_GREY,
    borderRadius: 5,
    //position: 'absolute',
  },

  buttonTextStyle: {
    textAlign: 'left',
    marginLeft: 42,
    fontFamily: FONT_FAMILY.primary,
    fontSize: 12,
    color: COLORS.GREY,
  },

  selectedBtnTextStyle: {
    textAlign: 'left',
    marginLeft: 42,
    fontFamily: FONT_FAMILY.primary,
    fontSize: 12,
    color: COLORS.BLACK,
  },
  dropdownStyle: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 5,
    //maxHeight: 200,
  },
  rowStyle: {
    borderBottomColor: COLORS.EXTRALIGHT_GREY,
  },
  rowTextStyle: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.BLACK,
    textAlign: 'left',
    marginLeft: 17.5,
  },
  arrow: {
    marginRight: 5,
    right: 7.5,
    position: 'absolute',
  },

  icon: {
    marginRight: 5,
    left: 15,
    position: 'absolute',
  },
});
