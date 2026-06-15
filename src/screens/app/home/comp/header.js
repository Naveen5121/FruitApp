import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Header = () => {
  return (
    <View style={styles.container}>
      
      {/* Top Row */}
      <View style={styles.topRow}>
        <View>
          <Text style={styles.unserviceable}>Delivery in 38 mins</Text>

          <TouchableOpacity style={styles.addressRow}>
            <Text style={styles.addressText}>
              17, Dwarka Nagar, Bangalore ..
            </Text>
            <Feather name="chevron-down" size={18} />
          </TouchableOpacity>
        </View>

        <View style={styles.iconRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="user" size={18} />
          </TouchableOpacity>

          
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={18} color="#666" />
        <TextInput
          placeholder="Search for Member's Pick"
          placeholderTextColor="#777"
          style={styles.searchInput}
        />
      </View>

    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#B7E4C7', // flat green
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unserviceable: {
    backgroundColor: '#FAD2E1',
    color: '#D00000',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    marginTop:10,
    marginBottom: 6,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressText: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 5,
  },
  iconRow: {
    flexDirection: 'row',
  },
  iconButton: {
    backgroundColor: '#E9F5EC',
    padding: 10,
    borderRadius: 50,
    marginLeft: 10,
  },
  searchContainer: {
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderRadius: 30,
    height: 48,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
    fontSize: 14,
  },
});