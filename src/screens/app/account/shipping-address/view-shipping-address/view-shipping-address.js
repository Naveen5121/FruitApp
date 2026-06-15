import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { Checkbox } from 'react-native-paper';
import styles from './style';

export default function ViewShippingAddress({ navigation }) {
  const [addrList, setAddrList] = useState([
    {
      name: 'John Doe',
      mobile: '9876543210',
      address: '123, ABC Apartments',
      landmark: 'Near Park',
      city: 'Bangalore',
      state: 'Karnataka',
      pin: '560001',
      default_address: 1,
      address_id: 1,
    },
    {
      name: 'Jane Smith',
      mobile: '9123456780',
      address: '456, XYZ Street',
      landmark: 'Opposite Mall',
      city: 'Bangalore',
      state: 'Karnataka',
      pin: '560002',
      default_address: 0,
      address_id: 2,
    },
  ]);

  return (
    <View style={styles.container}>

       {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Addresses</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={'white'} />
        </TouchableOpacity>
      </View>

      {addrList.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 50 }}>No Addresses Saved!</Text>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 15 }}>
          {addrList.map((item, index) => (
            <View style={styles.card} key={index}>
              <View style={styles.cardHeader}>
                <Text style={styles.name}>{item.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => console.log('Edit', item.address_id)}
                    style={{ marginRight: 12 }}
                  >
                    <Feather name="edit" size={20} color="#0B5D3B" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => console.log('Delete', item.address_id)}>
                    <Feather name="trash-2" size={20} color="#B00020" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.phone}>+91 {item.mobile}</Text>
              <Text style={styles.address}>
                {item.address}, {item.landmark}, {item.city}, {item.state} - {item.pin}
              </Text>

              <View style={styles.defaultContainer}>
                <Checkbox
                  status={item.default_address === 1 ? 'checked' : 'unchecked'}
                  color="#0B5D3B"
                  onPress={() => console.log('Set default', item.address_id)}
                />
                <Text style={styles.defaultText}>Set as default address</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddShippingAddress')}
      >
        <Feather name="plus" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}