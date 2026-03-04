import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

const OtpScreen = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '']);

  const inputs = useRef([]);

  const handleChange = (text, index) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1].focus();
    }

    if (!text && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const verifyOtp = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp === '1234') {
      navigation.replace('BottomTabs');
    } else {
      alert('Invalid OTP');
    }
  };

  return (
    <View style={styles.container}>
      
      {/* Back Arrow */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={24} color="#222" />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Please enter the OTP</Text>
      <Text style={styles.subtitle}>
        Enter the otp sent to +91-8431736919
      </Text>

      {/* OTP Boxes */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (inputs.current[index] = ref)}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, index)}
          />
        ))}
      </View>

      {/* Demo OTP */}
      <Text style={styles.demoText}>Demo OTP : 1234</Text>

      {/* Retry */}
      <Text style={styles.retryText}>
        Didn't receive OTP? 
      </Text>

      {/* Verify Button */}
      <TouchableOpacity style={styles.verifyButton} onPress={verifyOtp}>
        <Text style={styles.verifyText}>Verify</Text>
      </TouchableOpacity>

    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F1EA',
    paddingHorizontal: 25,
    paddingTop: 60,
  },

  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
  },

  title: {
    fontSize: 32,
    color: '#333',
    marginTop: 60,
  },

  subtitle: {
    fontSize: 18,
    color: '#555',
    marginTop: 10,
    marginBottom: 40,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  otpInput: {
    width: 55,
    height: 60,
    borderBottomWidth: 2,
    borderBottomColor: '#D6D6D6',
    fontSize: 24,
    textAlign: 'center',
  },

  demoText: {
    textAlign: 'center',
    color: '#2E7D32',
    fontSize: 14,
    marginBottom: 20,
  },

  retryText: {
    color: '#555',
    fontSize: 14,
    marginBottom: 60,
  },

  verifyButton: {
    height: 55,
    borderRadius: 30,
    backgroundColor: '#0B4D2B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  verifyText: {
    color: '#fff',
    fontSize: 18,
  },
});