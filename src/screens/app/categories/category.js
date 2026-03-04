import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";



import Feather from 'react-native-vector-icons/Feather';
import styles from "./style";

export default function Category({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedTab, setSelectedTab] = useState("Fresh Fruits");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [cart, setCart] = useState({});

  // 🔹 Top Tabs
  const TABS = [
    "Fresh Fruits",
    "Exotic Fruits",
    "Dry Fruits",
    "Sliced Fruits",
    "Frozen Fruits",
  ];

  // 🔹 Rounded Filters
  const FILTERS = [
    "All",
    "Cut Fruits",
    "Daily Fruits",
    "Organic Fruits",
    "Seasonal",
  ];

  // 🔹 Products
  const PRODUCTS = [
    {
      id: "1",
      name: "Apple",
      weight: "1 Kg",
      desc: "Fresh & juicy",
      price: 120,
      oldPrice: 150,
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    },
    {
      id: "2",
      name: "Banana",
      weight: "500 g",
      desc: "Naturally sweet",
      price: 40,
      oldPrice: 55,
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQcJ5HXSi4gR19sxLIllkyevcrQkvHLvrI43U2oDCfxSyJwmpmrQS976AORiRWvyBKeJwGrm8OigBtEpvklv0OGrQe12PG58zNdpoxz1Cq7hvWjPgMM6hHMLGu3mJSkLmh_WSWRGl8&usqp=CAc",
    },
    {
      id: "3",
      name: "Mango",
      weight: "1 Kg",
      desc: "Alphonso special",
      price: 180,
      oldPrice: 220,
      image:
        "https://images.unsplash.com/photo-1553279768-865429fa0078",
    },
    {
      id: "4",
      name: "Watermelon",
      weight: "1 Pc",
      desc: "Sweet & fresh",
      price: 60,
      oldPrice: 75,
      image:
        "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRNyKZ4l_r_6OxEKVGqXBEmIrTMWlW202DxXvZKOr4gmwgWlenJWvFlQLA_zjiZmL7xbP_EY4JNNpI0DhxI_VpWHIeGMf5ddFYWTLRHMOqwd_r-ykneRGssZr-N1AwYzwHnrpNW5w&usqp=CAc",
    },
    {
      id: "5",
      name: "Apple",
      weight: "1 Kg",
      desc: "Fresh & juicy",
      price: 120,
      oldPrice: 150,
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    },
    {
      id: "6",
      name: "Banana",
      weight: "500 g",
      desc: "Naturally sweet",
      price: 40,
      oldPrice: 55,
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQcJ5HXSi4gR19sxLIllkyevcrQkvHLvrI43U2oDCfxSyJwmpmrQS976AORiRWvyBKeJwGrm8OigBtEpvklv0OGrQe12PG58zNdpoxz1Cq7hvWjPgMM6hHMLGu3mJSkLmh_WSWRGl8&usqp=CAc",
    },
    {
      id: "7",
      name: "Mango",
      weight: "1 Kg",
      desc: "Alphonso special",
      price: 180,
      oldPrice: 220,
      image:
        "https://images.unsplash.com/photo-1553279768-865429fa0078",
    },
    {
      id: "8",
      name: "Watermelon",
      weight: "1 Pc",
      desc: "Sweet & fresh",
      price: 60,
      oldPrice: 75,
      image:
        "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRNyKZ4l_r_6OxEKVGqXBEmIrTMWlW202DxXvZKOr4gmwgWlenJWvFlQLA_zjiZmL7xbP_EY4JNNpI0DhxI_VpWHIeGMf5ddFYWTLRHMOqwd_r-ykneRGssZr-N1AwYzwHnrpNW5w&usqp=CAc",
    },
  ];

  // 🔹 Add to cart
  const handleAdd = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const filteredProducts = PRODUCTS.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        
        {/* 🔍 Search Bar */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#777" />
          <TextInput
            placeholder="Search fruits..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            returnKeyType="search"
            keyboardShouldPersistTaps="handled"
          />
        </View>

        <View style={styles.topSection}>

  {/* Tabs */}
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ alignItems: "center" }}
  >
    {TABS.map((tab) => (
      <TouchableOpacity key={tab} onPress={() => setSelectedTab(tab)}>
        <Text
          style={[
            styles.tabText,
            selectedTab === tab && styles.activeTab,
          ]}
        >
          {tab}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
  
  {/* 👇 GAP VIEW */}
  <View style={styles.smallGap} />

  {/* Filters */}
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ alignItems: "center" }}
  >
    {FILTERS.map((item) => {
      const isActive = selectedFilter === item;
      return (
        <TouchableOpacity
          key={item}
          style={[
            styles.filterButton,
            isActive && styles.filterActive,
          ]}
          onPress={() => setSelectedFilter(item)}
        >
          <Text
            style={[
              styles.filterText,
              isActive && styles.filterTextActive,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>

</View>
        {/* 🔹 Products */}
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />

              <Text style={styles.weight}>{item.weight}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.desc}</Text>

              <View style={styles.priceRow}>
                <View>
                  <Text style={styles.price}>₹{item.price}</Text>
                  <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
                </View>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => handleAdd(item.id)}
                >
                  <Feather name="plus" size={20} color="#1b5e20" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </TouchableWithoutFeedback>
  </KeyboardAvoidingView>
);
}