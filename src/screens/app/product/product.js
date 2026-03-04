import React, { useState, useRef} from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
  Easing,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const images = [
  "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&q=80",
  "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=800&q=80",

];

export default function ProductScreen() {
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const animation = useRef(new Animated.Value(0)).current;

  const handleAddToCart = () => {
    setQuantity(1);

    Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  };

  const increaseQty = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    } else {
      // Reset to initial Add button
      Animated.timing(animation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start(() => setQuantity(0));
    }
  };

  const animatedWidth = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["100%", "100%"],
  });


  const handleScroll = (event) => {
    const slide = Math.round(
      event.nativeEvent.contentOffset.x / (width - 32)
    );
    setActiveIndex(slide);
  };



  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Fresh Red Apple</Text>

        {/* Spacer to balance layout */}
        <View style={{ width: 22 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* IMAGE SLIDER */}
        <View style={styles.imageCard}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScroll}
          >
            {images.map((item, index) => (
              <Image
                key={index}
                source={{ uri: item }}
                style={styles.productImage}
                resizeMode="contain"
              />
            ))}
          </ScrollView>

          {/* Pagination */}
          <View style={styles.pagination}>
            {images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeIndex === index && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* HIGHLIGHTS */}
        <View style={styles.highlightsRow}>
          <View style={styles.highlightLabel}>
            <Feather name="star" size={16} color="#1b5e20" />
            <Text style={styles.highlightTitle}> Highlights</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.highlightCard}>
              <Text style={styles.highlightText}>Farm Fresh</Text>
            </View>
            <View style={styles.highlightCard}>
              <Text style={styles.highlightText}>Naturally Sweet</Text>
            </View>
            <View style={styles.highlightCard}>
              <Text style={styles.highlightText}>Rich in Fiber</Text>
            </View>
            <View style={styles.highlightCard}>
              <Text style={styles.highlightText}>No Chemicals</Text>
            </View>
          </ScrollView>
        </View>

        {/* DETAILS */}
        <View style={styles.detailsCard}>
          <Text style={styles.productName}>Fresh Red Apple</Text>
          <Text style={styles.weight}>1 Kg</Text>

          <View style={styles.priceRow}>
            <Text style={styles.newPrice}>₹149</Text>
            <Text style={styles.oldPrice}>₹199</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.aboutTitle}>About this product</Text>

          <Text style={styles.aboutText}>
            <Text style={styles.bold}>Why you'll love it: </Text>
            Naturally sweet, juicy and crisp apples. Perfect for daily healthy snacking.
          </Text>

          <Text style={styles.aboutText}>
            <Text style={styles.bold}>How to use: </Text>
            Wash and eat fresh. Use in salads, desserts or smoothies.
          </Text>

          <Text style={styles.aboutText}>
            <Text style={styles.bold}>Storage Information: </Text>
            Store in refrigerator to maintain freshness.
          </Text>
        </View>

      </ScrollView>

      {/* ADD TO CART */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomBar}>
        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.cartButton}
            onPress={handleAddToCart}
          >
            <Text style={styles.cartText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <Animated.View style={[styles.expandedContainer, { width: animatedWidth }]}>
            
            {/* VIEW CART BUTTON */}
            <TouchableOpacity
              style={styles.viewCartButton}
              onPress={() => navigation.navigate("Cart")}
            >
              <Text style={styles.viewCartText}>View Cart</Text>
            </TouchableOpacity>

            {/* QUANTITY STEPPER */}
            <View style={styles.stepper}>
              <TouchableOpacity onPress={decreaseQty}>
                <Text style={styles.stepperText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.quantityText}>{quantity}</Text>

              <TouchableOpacity onPress={increaseQty}>
                <Text style={styles.stepperText}>+</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}
      </View>
    

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EFE7",
  },

  imageCard: {
    marginTop:10,
    margin: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingVertical: 30,
    alignItems: "center",
  },

  productImage: {
    width: width - 32,
    height: 250,
    borderRadius:20,
  },

  pagination: {
    flexDirection: "row",
    marginTop: 15,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D3D3D3",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#1b5e20",
    width: 10,
    height: 10,
  },

  highlightsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
  },

  highlightLabel: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },

  highlightTitle: {
    fontWeight: "600",
    color: "#1b5e20",
  },

  highlightCard: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },

  highlightText: {
    fontSize: 13,
  },

  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    margin: 16,
  },

  productName: {
    fontSize: 20,
    fontWeight: "700",
  },

  weight: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  newPrice: {
    fontSize: 20,
    fontWeight: "bold",
  },

  oldPrice: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
    marginLeft: 10,
  },

  divider: {
    height: 1,
    backgroundColor: "#E6E6E6",
    marginVertical: 15,
  },

  aboutTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  aboutText: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
    marginBottom: 10,
  },

  bold: {
    fontWeight: "600",
  },

  bottomBar: {
    padding: 16,
    backgroundColor: "#F3EFE7",
  },

  cartButton: {
    backgroundColor: "#1b5e20",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  header: {
    marginTop:20,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: 16,
  paddingVertical: 12,
  backgroundColor: "#F3EFE7",
},

headerTitle: {
  marginRight:160,
  fontSize: 18,
  fontWeight: "600",
},

 bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 16,
    backgroundColor: "#fff",
  },

  cartButton: {
    backgroundColor: "#0A5C36",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  expandedContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  viewCartButton: {
    flex: 1,
    backgroundColor: "#E8F3ED",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
  },

  viewCartText: {
    color: "#0A5C36",
    fontWeight: "600",
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0A5C36",
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  stepperText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 10,
  },

  quantityText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 6,
  },
});