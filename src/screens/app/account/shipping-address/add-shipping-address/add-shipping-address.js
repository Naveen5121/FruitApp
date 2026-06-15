import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../../../constants/colors';
import styles from './style';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddShippingAddress({ navigation }) {
  const [addrType, setAddrType] = useState(1);
  const [name, setName] = useState('');
  const [mobNo, setMobNo] = useState('');
  const [addr, setAddr] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  const type = [
    { id: 1, title: 'HOME', icon: 'home' },
    { id: 2, title: 'WORK', icon: 'briefcase' },
    { id: 3, title: 'OTHER', icon: 'map-pin' },
  ];

  const handleSave = () => {
    console.log('Save button pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={COLORS.WHITE} />
        </TouchableOpacity>

        <Text style={styles.screenTitle}>Add Shipping Address</Text>

        {/* Empty space to balance layout */}
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 30, paddingHorizontal: 18 }}
        showsVerticalScrollIndicator={false}
      >
        {/* INPUT CARDS */}

        <View style={styles.inputCard}>
          <Feather name="user" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Full Name"
            placeholderTextColor={'black'}
            value={name}
            onChangeText={setName}
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="smartphone" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Phone Number (+91)"
            placeholderTextColor={'black'}
            value={mobNo}
            onChangeText={setMobNo}
            keyboardType="phone-pad"
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="home" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Flat No / Building Name"
            placeholderTextColor={'black'}
            value={addr}
            onChangeText={setAddr}
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="map-pin" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Locality / Area / Street"
            placeholderTextColor={'black'}
            value={landmark}
            onChangeText={setLandmark}
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="hash" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Pin Code"
            placeholderTextColor={'black'}
            value={pinCode}
            onChangeText={setPinCode}
            keyboardType="number-pad"
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="map" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="City"
            placeholderTextColor={'black'}
            value={city}
            onChangeText={setCity}
            style={styles.inputText}
          />
        </View>

        <View style={styles.inputCard}>
          <Feather name="map" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="State"
            placeholderTextColor={'black'}
            value={state}
            onChangeText={setState}
            style={styles.inputText}
          />
        </View>

        {/* ADDRESS TYPE */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginVertical: 20,
          }}
        >
          {type.map(item => (
            <TouchableOpacity
              key={item.id}
              style={
                addrType === item.id
                  ? styles.addrTypeActive
                  : styles.addrTypeInactive
              }
              onPress={() => setAddrType(item.id)}
            >
              <Feather
                name={item.icon}
                size={18}
                color={
                  addrType === item.id ? COLORS.PRIMARY : COLORS.GREY
                }
              />
              <Text
                style={
                  addrType === item.id
                    ? styles.addrTypeTextActive
                    : styles.addrTypeTextInactive
                }
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}