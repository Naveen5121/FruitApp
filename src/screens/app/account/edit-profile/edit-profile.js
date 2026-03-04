import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import styles from './style';

export default function EditProfile({ navigation }) {

  // Dummy Default Values (UI Only)
  const [username, setUsername] = useState('John Doe');
  const [email] = useState('johndoe@gmail.com');
  const [phoneNo] = useState('9876543210');

  const onSubmit = () => {
    if (!username || username.trim().length === 0) {
      Alert.alert('Error', 'Please Enter Username');
      return;
    }

    // UI Success Only
    Alert.alert('Success', 'Profile Updated Successfully (UI Only)');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.screenTitle}>Edit Profile</Text>

        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {/* NAME */}
        <View style={styles.inputCard}>
          <Feather name="user" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="First & Last Name"
            value={username}
            onChangeText={setUsername}
            style={styles.inputText}
          />
        </View>

        {/* EMAIL */}
        <View style={styles.inputCard}>
          <Feather name="mail" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Email ID"
            value={email}
            editable={false}
            style={styles.inputText}
          />
        </View>

        {/* PHONE */}
        <View style={styles.inputCard}>
          <Feather name="smartphone" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Mobile Number"
            value={phoneNo}
            editable={false}
            style={styles.inputText}
          />
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveBtn} onPress={onSubmit}>
          <Text style={styles.saveBtnText}>SAVE DETAILS</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}