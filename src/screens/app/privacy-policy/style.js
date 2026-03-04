import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
   header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 22,
    borderBottomWidth: 1.2,
    borderBottomColor: COLORS.BLACK,
  },
  screenTitle: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 20,
    color: COLORS.BLACK,
  },
  card: {
    backgroundColor: '#fdf4ec', // same as Profile screen cards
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
