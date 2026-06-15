// style.js
import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../../../../constants/colors';
import { FONT_FAMILY } from '../../../../../constants/font-family';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    
  },
  screenTitle: {
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 20,
    color: 'white',
  },

  card: {
    backgroundColor: '#fdf4ec',
    borderRadius: 18,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    marginTop:10,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  name: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.BLACK,
    flex: 1,
  },

  phone: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    color: COLORS.BLACK,
    marginBottom: 5,
  },

  address: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY,
    color: COLORS.BLACK,
    marginBottom: 10,
  },

  defaultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  defaultText: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.BLACK,
  },
 header: {
    backgroundColor: '#1E4D3B',
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginTop:45,
  },

  addBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0B5D3B',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    marginBottom:50,
  },
});
