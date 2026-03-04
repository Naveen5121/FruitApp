import {COLORS} from '../constants/colors';
import RazorpayCheckout from 'react-native-razorpay';
import {Image} from 'react-native';
import {IMAGES} from '../constants/images';

const PAYMENT = {
  async RazorpayPayment(profile, amount) {
    console.log(profile, amount);
    try {
      var options = {
        description: 'Payment',
        image: Image.resolveAssetSource(IMAGES.LOGO).uri,
        currency: 'INR',
        key: 'rzp_test_wt3VZ7nDSv5COS',
        //  key: 'rzp_live_2JA2pZysnM9sTR',
        amount: parseFloat(amount.replace(/,/g, '')) * 100,
        // amount: 100 * 100,
        name: 'FruitWalah',
        notify: {
          sms: true,
        },
        prefill: {
          email: profile.email,
          contact: '+91' + profile.phone,
          name: profile.name,
        },
        theme: {color: COLORS.PRIMARY, backdrop_color: COLORS.WHITE},
      };
      const data = await RazorpayCheckout.open(options);

      if (data) {
        return data;
      } else {
        return false;
      }
    } catch (error) {
      return error.response;
    }
  },
};

export {PAYMENT};
