import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const categories = [
  {
    id: "1",
    title: "Fresh Fruits",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5rGAYo0IfaL0D8tLXb23tuAMOWC2viTpefQ&s",
  },
  {
    id: "2",
    title: "Sliced Fruits",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxwRXl7Sl1PIuulz5qKuNwOqq6RUkP3qNciA&s",
  },
  {
    id: "3",
    title: "Frozen Fruits",
    image:
      "https://mir-s3-cdn-cf.behance.net/project_modules/fs/802129182745117.6532c281c872f.jpg",
  },
  {
    id: "4",
    title: "Exotic Fruits",
    image:
      "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=400",
  },
  {
    id: "5",
    title: "Dry Fruits",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5rGAYo0IfaL0D8tLXb23tuAMOWC2viTpefQ&s",
  },
  {
    id: "6",
    title: "Fruit Combos",
    image:
      "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?q=80&w=400",
  },
];

const ShopByStore = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Shop by Type</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={3}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Categories")}
          >
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </View>
            <Text style={styles.label}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default ShopByStore;

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 15,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2c2c2c",
    marginBottom: 20,
  },

  item: {
    flex: 1,
    alignItems: "center",
    marginBottom: 10,
  },

  imageContainer: {
    width: 120,
    height: 120,
    backgroundColor: "#EADFCF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 90,
    height: 90,
    resizeMode: 'cover',
    borderRadius:20,
    
  },

  label: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "500",
    color: "#222",
    textAlign: "center",
  },
});