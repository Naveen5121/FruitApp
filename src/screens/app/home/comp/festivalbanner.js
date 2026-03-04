import React, { memo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";

const bestSellerData = [
  {
    id: "1",
    name: "Apple",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    price: 120,
    oldPrice: 200,
    weight: "1 kg",
    desc: "Premium quality",
  },
  {
    id: "2",
    name: "Mango",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078",
    price: 200,
    oldPrice: 250,
    weight: "1 kg",
    desc: "Alphanso Special",
  },
  {
    id: "3",
    name: "Watermelon",
    image:
      "https://img.freepik.com/free-photo/green-striped-ripe-watermelon-with-slice-cross-section-isolated-white-background-with-copy-space-text-images-special-kind-berry-sweet-pink-flesh-with-black-seeds-side-view_639032-1254.jpg",
    price: 90,
    oldPrice: 150,
    weight: "1 kg",
    desc: "Sweet and Healthy",
  },
];

const ProductCard = memo(({ item }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={() => navigation.navigate('ProductDetails')}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />

      <Text style={styles.weight}>{item.weight}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.desc}>{item.desc}</Text>

      <View style={styles.priceRow}>
        <View>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
        </View>

        <TouchableOpacity style={styles.addButton}>
          <Feather name="plus" size={18} color="#1b5e20" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

const FestivalCard = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCGuMuTlwC1xbM0J2UpLDN5tGsURVXqG-N0w&s",
        }}
        style={styles.banner}
        imageStyle={{ borderRadius: 25 }}
      >
        <View style={styles.overlay}>
           <Text style={styles.heading}>Festive Season is on!</Text>

          <FlatList
            data={bestSellerData}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 10 }}
            renderItem={({ item }) => <ProductCard item={item} />}
          />
        </View>
      </ImageBackground>
    </View>
  );
};

export default FestivalCard;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  banner: {
    width: '100%',
    paddingVertical: 20,
  },

  overlay: {
    
    borderRadius: 25,
    paddingVertical: 20,
  },

  heading: {
    fontSize: 22,
    marginTop:-20,
    fontWeight: "800",
    marginLeft: 16,
    marginBottom: 15,
    color: "dark-grey",
  },

  card: {
    marginTop:10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    marginRight: 14,
    width: 170,
    elevation: 3,
    marginBottom: 0,
  },

  cardImage: {
    width: "100%",
    height: 110,
    borderRadius: 15,
  },

  weight: {
    marginTop: 8,
    fontSize: 12,
    color: "#666",
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
  },

  desc: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
  },

  oldPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },

  addButton: {
    backgroundColor: "#E8F5E9",
    padding: 8,
    borderRadius: 20,
  },
});