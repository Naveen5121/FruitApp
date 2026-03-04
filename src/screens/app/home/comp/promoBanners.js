import React, { memo, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import COLORS from "../../../../constants/color";

const banners = [
  {
    id: "1",
    logo: "https://picsum.photos/40/40?random=301",
    title: "Flat ₹200 off on frozen fruits package",
    subtitle: "Unlock on orders above ₹999",
  },
  {
    id: "2",
    logo: "https://picsum.photos/40/40?random=302",
    title: "Get 10% Cashback",
    subtitle: "Up to ₹100 on first order",
  },
  {
    id: "3",
    logo: "https://picsum.photos/40/40?random=303",
    title: "Free Delivery",
    subtitle: "On orders above ₹199",
  },
];

const BannerCard = memo(({ item, index }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.bannerCard,
        {
          opacity: fadeAnim,
          transform: [{ translateX: slideAnim }],
        },
      ]}
    >
      <TouchableOpacity style={styles.bannerContent} activeOpacity={0.9}>
        <Image source={{ uri: item.logo }} style={styles.bannerLogo} />

        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
        </View>

        <Feather
          name="chevron-right"
          size={18}
          color={COLORS.primary}
        />
      </TouchableOpacity>
    </Animated.View>
  );
});

const PromoBanners = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {banners.map((item, index) => (
          <BannerCard key={item.id} item={item} index={index} />
        ))}
      </ScrollView>
    </View>
  );
};

export default PromoBanners;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  bannerCard: {
    width: 250,
    borderRadius: 16,
    marginRight: 14,
    backgroundColor: "#E8F5EC", // soft green
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.05)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  bannerLogo: {
    width: 42,
    height: 42,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#FFFFFF",
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.textSecondary,
  },
});