import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../constants/colors';
import { FONT_FAMILY } from '../../../../constants/font-family';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 18,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 22,
    borderBottomWidth: 1.2,
    borderBottomColor: COLORS.BLACK,
    marginBottom: 20,
  },
  screenTitle: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 20,
    color: COLORS.BLACK,
  },

  /* INPUT CARD - each input is itself a card */
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fdf4ec', // same as profile screen cards
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    marginBottom: 14,
  },
  icon: {
    marginRight: 12,
  },
  inputText: {
    flex: 1,
    fontFamily: FONT_FAMILY.PRIMARY,
    fontSize: 16,
    color: COLORS.BLACK,
  },

  /* SAVE BUTTON */
  saveBtn: {
    backgroundColor: '#0B5D3B', // dark green
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  saveBtnText: {
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 16,
  },
});
