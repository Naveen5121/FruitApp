import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import { FONT_FAMILY } from '../../../constants/font-family';

export default function ProfileInformation({ navigation }) {
  const [name, setName] = useState('Naveen');
  const [mobile, setMobile] = useState('+918431736919');
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile Information</Text>

        <View style={{ width: 22 }} />
      </View>

      {/* BODY */}
      <View style={styles.content}>
        {/* Name */}
        <Text style={styles.label}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        {/* Mobile */}
        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          value={mobile}
          editable={false}
          style={styles.input}
        />

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email address"
          placeholderTextColor="#8c8c8c"
          style={styles.input}
        />
      </View>

      {/* BOTTOM BUTTON */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECEBE4',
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

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: FONT_FAMILY?.primaryMedium,
  },

  content: {
    padding: 20,
  },

  label: {
    fontSize: 15,
    marginBottom: 8,
    color: '#000',
    fontFamily: FONT_FAMILY?.primaryMedium,
  },

  input: {
    backgroundColor: '#E6E3D8',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 25,
    fontSize: 15,
    fontFamily: FONT_FAMILY?.primaryRegular,
    borderWidth: 1,
    borderColor: '#D5D2C6',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    backgroundColor: '#ECEBE4',
  },

  button: {
    backgroundColor: '#128A43',
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    marginBottom:40,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONT_FAMILY?.primaryMedium,
  },
});
