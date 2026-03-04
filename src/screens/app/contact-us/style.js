import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },

  contentContainer: {alignItems: 'center', marginVertical: 30},

  listTitle: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
  },

  subHeading: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.GREY,
    marginVertical: 2.5,
    marginHorizontal: 10,
    textAlign: 'center',
  },

  heading: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    marginTop: -20,
    marginBottom: 60,
  },

  image: {
    height: 225,
    width: 275,
    resizeMode: 'contain',
  },

  icon: {
    height: 24,
    width: 24,
    marginRight: 20,
  },

  email: {
    height: 42,
    width: 42,
    marginTop: 40,
    marginBottom: 30,
  },

  call: {
    height: 24,
    width: 24,
  },
});
