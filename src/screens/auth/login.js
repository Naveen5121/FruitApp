import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useState } from 'react';
import Feather from 'react-native-vector-icons/Feather';

const LoginScreen = ({navigation}) => {

  
  const [mobile, setMobile] = useState('');
  const [accepted, setAccepted] = useState(false);
  
  const handleLogin = () => {
  if (!accepted) {
    alert('Please accept Terms & Privacy Policy');
    return;
  }

    if (mobile.length !== 10) {
    alert('Enter a valid 10 digit mobile number');
    return;
  }

  // Proceed to OTP or next screen
  navigation.navigate('otp');
};

  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1F3B2D" />

      {/* TOP GREEN SECTION */}
      <View style={styles.topSection}>
        

        <Text style={styles.logo}>Fruit Basket 🧺</Text>
        <Text style={styles.tagline}>
          Fresh fruits. Delivered in minutes
        </Text>
      </View>

      {/* BOTTOM LOGIN SECTION */}
      <View style={styles.bottomSection}>
        <Text style={styles.title}>Login with mobile number</Text>

        {/* Phone Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.countryCode}>+91</Text>
          <View style={styles.divider} />
          <TextInput
              placeholder="Enter mobile number"
              placeholderTextColor="#9E9E9E"
              keyboardType="number-pad"
              maxLength={10}
              value={mobile}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9]/g, '');
                setMobile(cleaned);
              }}
              style={styles.input}
            />
        </View>

        <View style={styles.line} />

        {/* Terms */}
   <View style={styles.termsContainer}>
      <TouchableOpacity
        style={[
          styles.checkIcon,
          { backgroundColor: accepted ? '#222' : '#fff',
            borderWidth: 1,
            borderColor: '#222'
          },
        ]}
        onPress={() => setAccepted(!accepted)}
      >
        {accepted && <Feather name="check" size={14} color="#fff" />}
      </TouchableOpacity>

      <Text style={styles.termsText}>
        By continuing, you agree to our{' '}
        <Text style={styles.link}>Terms</Text> and{' '}
        <Text style={styles.link}>Privacy Policy</Text>.
      </Text>
    </View>

        {/* Continue Button */}
        <TouchableOpacity style={styles.continueButton} onPress={handleLogin}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  topSection: {
    flex: 1,
    backgroundColor: '#1F3B2D',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  skipContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
  },

  skipText: {
    color: '#fff',
    fontSize: 16,
  },

  logo: {
    color: '#F5F5F5',
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  tagline: {
    marginTop: 15,
    color: '#E0E0E0',
    fontSize: 18,
  },

  bottomSection: {
    flex: 1.2,
    backgroundColor: '#F2F2F2',
    paddingHorizontal: 25,
    paddingTop: 40,
  },

  title: {
    fontSize: 26,
    color: '#333',
    marginBottom: 40,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  countryCode: {
    fontSize: 20,
    color: '#333',
  },

  divider: {
    width: 1,
    height: 25,
    backgroundColor: '#BDBDBD',
    marginHorizontal: 15,
  },

  input: {
    flex: 1,
    fontSize: 18,
    color: '#333',
  },

  line: {
    height: 1,
    backgroundColor: '#D6D6D6',
    marginTop: 10,
    marginBottom: 30,
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 40,
  },

  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 3,
  },

  termsText: {
    flex: 1,
    color: '#444',
    fontSize: 14,
    lineHeight: 20,
  },

  link: {
    textDecorationLine: 'underline',
    fontWeight: '500',
  },

  continueButton: {
    height: 55,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },

  continueText: {
    fontSize: 18,
    color: 'black',
  },
});