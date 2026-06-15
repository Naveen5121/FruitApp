import React, { useRef, useState, useCallback, memo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  Animated,
} from "react-native";
import { BANNERS } from "../../../../data/products";
import COLORS from "../../../../constants/color";


const { width } = Dimensions.get("window");
const BANNER_WIDTH = width - 32;

// Animated Dot Component
const AnimatedDot = memo(({ isActive }) => {
  const dotAnim = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.spring(dotAnim, {
      toValue: isActive ? 1 : 0,
      tension: 50,
      friction: 7,
      useNativeDriver: false,
    }).start();
  }, [isActive]);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          width: dotAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [6, 20],
          }),
          backgroundColor: dotAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ["#DADADA", "#35822c"],
          }),
        },
      ]}
    />
  );
});

const BannerItem = memo(({ item, index }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.8}
          onPress={handlePress}
        >
          <Text style={styles.ctaText}>Shop Now</Text>
        </TouchableOpacity>
      </View>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
    </Animated.View>
  );
});

const BannerCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderItem = useCallback(
    ({ item, index }) => <BannerItem item={item} index={index} />,
    []
  );

  const keyExtractor = useCallback((item) => item.id, []);

  const currentIndex = useRef(0);

React.useEffect(() => {
  const interval = setInterval(() => {
    currentIndex.current =
      (currentIndex.current + 1) % BANNERS.length;

    flatListRef.current?.scrollToIndex({
      index: currentIndex.current,
      animated: true,
    });

    setActiveIndex(currentIndex.current);
  }, 2000);

  return () => clearInterval(interval);
}, []);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={BANNERS}
        keyExtractor={keyExtractor}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={BANNER_WIDTH + 16}
        decelerationRate="fast"
        scrollEventThrottle={16}
        onScrollToIndexFailed={()=>{}}
        contentContainerStyle={styles.listContent}
        renderItem={renderItem}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: BANNER_WIDTH + 16,
          offset: (BANNER_WIDTH + 16) * index,
          index,
        })}
        removeClippedSubviews={true}
        maxToRenderPerBatch={2}
        windowSize={3}
      />

      {/* Pagination dots with smooth animation */}
      <View style={styles.pagination}>
        {BANNERS.map((_, index) => (
          <AnimatedDot
            key={index}
            isActive={index === activeIndex}
          />
        ))}
      </View>
    </View>
  );
};

export default memo(BannerCarousel);
const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  card: {
    width: BANNER_WIDTH,
    backgroundColor: "#edf4e8",
    borderRadius: 20,
    padding: 24,
    marginRight: 16,
    flexDirection: "row",
    alignItems: "center",
    overflow:'hidden',
    borderWidth: 0.2,
    borderColor: "rgba(255, 255, 255, 0.05)",
    elevation: 6,
    marginBottom:10,
    marginTop:10,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 10,
    lineHeight: 28,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.textSecondary,
    marginBottom: 14,
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 4,
   
    elevation: 4,
    borderWidth: 0.5,
    borderColor: COLORS.primaryDark,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.textPrimary,
    letterSpacing: 0.3,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 14,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    gap: 5,
    color:'#ffffff'
  },
  dot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
});
