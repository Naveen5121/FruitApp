// style.js
import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../../constants/colors';
import { FONT_FAMILY } from '../../../../../constants/font-family';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fdf4ec',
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

  /* ADDRESS TYPE BUTTONS */
  addrTypeActive: {
    flex: 1,
    marginRight: 10,
    backgroundColor: COLORS.SECONDARY,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  addrTypeInactive: {
    flex: 1,
    marginRight: 10,
    backgroundColor: COLORS.BG,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  addrTypeTextActive: {
    color: COLORS.PRIMARY,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 14,
    marginLeft: 6,
  },

  addrTypeTextInactive: {
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    fontSize: 14,
    marginLeft: 6,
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
