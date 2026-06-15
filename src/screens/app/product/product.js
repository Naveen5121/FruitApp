import React, { useState, useRef, useEffect } from "react";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const images = [
  "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&q=80",
  "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=800&q=80",
];

export default function ProductScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const animation = useRef(new Animated.Value(0)).current;
  const shimmerValue = useRef(new Animated.Value(0)).current;

  const highlightScrollRef = useRef(null);

  const highlightItems = [
  "Farm Fresh",
  "Naturally Sweet",
  "Rich in Fiber",
  "No Chemicals",
];

  /* HIGHLIGHTS TEXT ANIMATION */
  const fullText = "HIGHLIGHTS";
const letterAnimation = useRef(new Animated.Value(fullText.length)).current;
const [displayText, setDisplayText] = useState(fullText);

  /* SHIMMER ANIMATION */
  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const shimmerTranslate = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-150, 250],
  });

  /* AUTO REMOVE LETTERS */
  useEffect(() => {
  const listener = letterAnimation.addListener(({ value }) => {
    const letters = Math.round(value);
    setDisplayText(fullText.slice(0, letters));
  });

  Animated.timing(letterAnimation, {
    toValue: 0,
    duration: 2500,
    easing: Easing.out(Easing.ease),
    useNativeDriver: false,
  }).start();

  return () => letterAnimation.removeListener(listener);
}, []);

  /* CLICK TO REVEAL LETTERS */
  const expandBadge = () => {
  Animated.timing(letterAnimation, {
    toValue: fullText.length,
    duration: 800,
    easing: Easing.out(Easing.ease),
    useNativeDriver: false,
  }).start();
};

  /* AUTO SCROLL HIGHLIGHTS */
  useEffect(() => {
  let scrollX = 0;

  const autoScroll = setInterval(() => {
    if (highlightScrollRef.current) {
      scrollX += 1;

      highlightScrollRef.current.scrollTo({
        x: scrollX,
        animated: false,
      });

      if (scrollX > 500) {
        scrollX = 0;
      }
    }
  }, 16);

  return () => clearInterval(autoScroll);
}, []);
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
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    } else {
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
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Fresh Red Apple</Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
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
          <TouchableOpacity onPress={expandBadge}>
           <Animated.View
                style={[
                  styles.highlightBadge,
                  {
                    width: letterAnimation.interpolate({
                      inputRange: [0, fullText.length],
                      outputRange: [40, 140],
                    }),
                  },
                ]}
              >
              <Text>✦</Text>

              <Text style={styles.highlightBadgeText}>
                {displayText}
              </Text>

              <Animated.View
                style={[
                  styles.shimmerOverlay,
                  {
                    transform: [
                      { translateX: shimmerTranslate },
                      { skewX: "-20deg" },
                    ],
                  },
                ]}
              />
            </Animated.View>
          </TouchableOpacity>

          <ScrollView
              ref={highlightScrollRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEnabled={false}
            >
              {[...highlightItems, ...highlightItems].map((item, index) => (
                <View key={index} style={styles.highlightCard}>
                  <Text style={styles.highlightText}>{item}</Text>
                </View>
              ))}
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
            Naturally sweet, juicy and crisp apples.
          </Text>

          <Text style={styles.aboutText}>
            <Text style={styles.bold}>How to use: </Text>
            Wash and eat fresh.
          </Text>

          <Text style={styles.aboutText}>
            <Text style={styles.bold}>Storage Information: </Text>
            Store in refrigerator.
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom + 10 },
        ]}
      >
        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.cartButton}
            onPress={handleAddToCart}
          >
            <Text style={styles.cartText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <Animated.View
            style={[styles.expandedContainer, { width: animatedWidth }]}
          >
            <TouchableOpacity
              style={styles.viewCartButton}
              onPress={() => navigation.navigate("Cart")}
            >
              <Text style={styles.viewCartText}>View Cart</Text>
            </TouchableOpacity>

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
  container: { flex: 1, backgroundColor: "#F3EFE7" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#F3EFE7",
  },

  headerTitle: { fontSize: 18, fontWeight: "600" },

  imageCard: {
    marginTop: 10,
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 30,
    alignItems: "center",
  },

  productImage: { width: width - 32, height: 250 },

  pagination: { flexDirection: "row", marginTop: 15 },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D3D3D3",
    marginHorizontal: 4,
  },

  activeDot: { backgroundColor: "#1b5e20", width: 10, height: 10 },

  highlightsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    borderRadius:50,
  },

  highlightBadge: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#E8F5E9",
  paddingHorizontal: 12,
  height: 50,
  borderRadius: 5,
  marginRight: 10,
  overflow: "hidden",
  borderWidth: 1,
  borderColor: "#C8E6C9",
},

  highlightBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#1b5e20",
    marginLeft: 6,
  },

 shimmerOverlay: {
  position: "absolute",
  top: -10,
  bottom: -10,
  width: 80,
  backgroundColor: "rgba(255,255,255,0.9)",
  opacity: 0.6,
},
  highlightCard: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  highlightText: { fontSize: 13, color: "#555" },

  detailsCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    margin: 16,
  },

  productName: { fontSize: 20, fontWeight: "700" },

  weight: { fontSize: 14, color: "#666", marginTop: 6 },

  priceRow: { flexDirection: "row", marginTop: 8 },

  newPrice: { fontSize: 20, fontWeight: "bold" },

  oldPrice: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
    marginLeft: 10,
  },

  divider: { height: 1, backgroundColor: "#E6E6E6", marginVertical: 15 },

  aboutTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8 },

  aboutText: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
    marginBottom: 10,
  },

  bold: { fontWeight: "600" },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: "#fff",
  },

  cartButton: {
    backgroundColor: "#0A5C36",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  cartText: { color: "#fff", fontSize: 16, fontWeight: "600" },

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

  viewCartText: { color: "#0A5C36", fontWeight: "600" },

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