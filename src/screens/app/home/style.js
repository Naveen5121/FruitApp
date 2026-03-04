import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    // paddingVertical: 10,
  },
  title: {
    textAlign: 'center',
    textTransform: 'uppercase',
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    fontSize: 12,
  },
  titleContainer: {
    backgroundColor: COLORS.PRIMARY,
    elevation: 10,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 10,
    //marginBottom: 5,
  },

  catCard: {
    backgroundColor: COLORS.BG,
    //  margin: 7.5,
    borderRadius: 50,
    elevation: 3,
    height: width / 4,
    width: width / 4,
    // width: 110,
    // height: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  catCardContainer: {
    width: width / 3 - 10,
    // backgroundColor: 'red',
    // height: 75,
    alignItems: 'center',
    marginBottom: 7.5,
    marginTop: 2.5,
  },

  icon: {
    height: width / 5.5,
    width: width / 5.5,
    // height: 75,
    //  width: 75,
    alignSelf: 'center',
    //marginTop: 7.5
  },

  item: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.PRIMARY_BOLD,
    textAlign: 'center',
    color: COLORS.DARK_GREY,
    textTransform: 'uppercase',
    // marginBottom: 7.5,
    marginTop: 10,
  },

  headingContainer: {
    paddingHorizontal: 15,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  catContainer: {
    marginTop: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    //  justifyContent: 'center',
  },

  heading: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.BLACK,
  },

  singleHeading: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    marginHorizontal: 15,
    marginTop: 20,
    color: COLORS.BLACK,
  },

  seeAll: {
    fontSize: 11,
    fontFamily: FONT_FAMILY.PRIMARY,
    color: COLORS.GREY,
  },

  borderCard: {
    paddingVertical: 12,
    flexDirection: 'row',
    borderWidth: 0.5,
    marginHorizontal: 20,
    marginTop: 15,
    borderColor: COLORS.LIGHT_GREY,
    borderRadius: 5,
    marginBottom: 10,
    //  backgroundColor: COLORS.BG,
  },

  cardHeading: {
    fontSize: 9.5,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.BLACK,
    textAlign: 'center',
    textTransform: 'uppercase',
    marginTop: 5,
  },
  iconImage: {
    height: 35,
    width: 35,
    marginBottom: 5,
  },
});