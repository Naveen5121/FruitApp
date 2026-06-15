import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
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
