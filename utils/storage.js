import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Clear all app storage (useful for fixing deserialization errors)
 */
export const clearAllStorage = async () => {
  try {
    await AsyncStorage.multiRemove([
      'cart-storage',
      'app-storage',
    ]);
    console.log('All storage cleared successfully');
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

/**
 * Clear specific storage key
 */
export const clearStorage = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    console.log(`Storage ${key} cleared successfully`);
    return true;
  } catch (error) {
    console.error(`Error clearing storage ${key}:`, error);
    return false;
  }
};

/**
 * Get storage item safely
 */
export const getStorageItem = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error(`Error getting storage item ${key}:`, error);
    // Clear corrupted data
    await AsyncStorage.removeItem(key);
    return null;
  }
};



