// ChangePassword.js
import React, { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import AnimatedInputBox from '../../../../components/animated-input-box';
import CustomBtn from '../../../../components/custom-btn';
import styles from './style';

export default function ChangePassword(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const onSubmit = () => {
    if (!oldPassword.trim()) {
      Alert.alert('Error', 'Please Enter Old Password');
      return;
    }

    if (!newPassword.trim()) {
      Alert.alert('Error', 'Please Enter New Password');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      Alert.alert('Error', 'New Password & Confirm Password must be Same');
      return;
    }

    // UI Success Only (No API)
    Alert.alert('Success', 'Password Changed Successfully (UI Only)');
    props.navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 15, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      {/* OLD PASSWORD */}
      <AnimatedInputBox
        placeholder="Enter Old Password"
        value={oldPassword}
        onChangeText={setOldPassword}
        icon="lock"
        secureText
      />

      {/* NEW PASSWORD */}
      <AnimatedInputBox
        placeholder="Enter New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        icon="lock"
        secureText
      />

      {/* CONFIRM NEW PASSWORD */}
      <AnimatedInputBox
        placeholder="Enter Confirm New Password"
        value={confirmNewPassword}
        onChangeText={setConfirmNewPassword}
        icon="lock"
        secureText
      />

      {/* SUBMIT BUTTON */}
      <CustomBtn
        title="CHANGE PASSWORD"
        onPress={onSubmit}
        isLoading={isLoading}
        marginVertical={20}
        bgColor="#0B5D3B"
      />
    </ScrollView>
  );
}