import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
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
];

const FruitsSection = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Everyday Essentials</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 5 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} activeOpacity={0.8} onPress={()=> navigation.navigate('Categories')}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </View>
            <Text style={styles.label}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default FruitsSection;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3EFE7",
    paddingTop: 20,
    paddingBottom: 10,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2c2c2c",
    marginLeft: 20,
    marginBottom: 20,
  },

  item: {
    alignItems: "center",
    marginRight: 20,
  },

  imageContainer: {
    width: 130,
    height: 130,
    backgroundColor: "#EADFCF",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 110,
    height: 110,
    resizeMode: "contain",
  },

  label: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "500",
    color: "#222",
  },
});