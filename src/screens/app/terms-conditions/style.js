import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

const CARD_BG = '#fdf4ec'; // same skin tone as profile

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  /* HEADER */
  screenTitle: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 22,
    color: COLORS.BLACK,
    marginBottom: 18,
  },

  /* CARD */
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 18,
    padding: 20,
  },

  info: {
    fontFamily: FONT_FAMILY.PRIMARY,
    fontSize: 15.5,
    color: COLORS.BLACK,
    lineHeight: 24,
  },
});
