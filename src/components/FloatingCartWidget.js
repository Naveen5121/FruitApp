import React, { useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Modal,
  Dimensions,
  FlatList,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "@react-native-community/blur";
import Feather from "react-native-vector-icons/Feather";
import useCartStore from "../../store/cartStore";
import useAppNavigation from "../hook/useAppNavigation";
import { formatPrice } from "../../utils/formatPrice";

const { height } = Dimensions.get("window");

const FloatingCartWidget = () => {
  const { navigate } = useAppNavigation();
  const { items, totalPrice, totalItems, increaseQuantity, decreaseQuantity, removeItem } = useCartStore();
  const [isModalVisible, setIsModalVisible] = React.useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  const deliveryFee = totalPrice >= 99 ? 0 : 10;
  const finalTotal = totalPrice + deliveryFee;

  useEffect(() => {
    if (isModalVisible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: height,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isModalVisible]);

  const handleCheckout = () => {
    setIsModalVisible(false);
    navigate("Checkout");
  };

  const keyExtractor = useCallback((item) => `${item.id}-${item.variant}`, []);

  const renderCartItem = useCallback(({ item }) => {
    const itemTotal = item.price * item.quantity;
    return (
      <View style={styles.cartItemContainer}>
        <Image source={{ uri: item.image }} style={styles.cartItemImage} />
        <View style={styles.cartItemDetails}>
          <Text style={styles.cartItemName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.cartItemVariant}>{item.variantLabel || item.variant}</Text>
          <View style={styles.cartItemPriceRow}>
            <Text style={styles.cartItemPrice}>{formatPrice(item.price)}</Text>
            <Text style={styles.cartItemTotal}> • {formatPrice(itemTotal)}</Text>
          </View>
        </View>
        <View style={styles.cartItemActions}>
          <TouchableOpacity
            onPress={() => removeItem(item.id, item.variant)}
            style={styles.removeItemButton}
            activeOpacity={0.7}
          >
            <Feather name="x-circle" size={20} color="#6B7280" />
          </TouchableOpacity>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => decreaseQuantity(item.id, item.variant)}
              activeOpacity={0.8}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            <View style={styles.quantityDisplay}>
              <Text style={styles.quantityText}>{item.quantity}</Text>
            </View>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => increaseQuantity(item.id, item.variant)}
              activeOpacity={0.8}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }, [increaseQuantity, decreaseQuantity, removeItem]);

  if (totalItems === 0) {
    return null;
  }

  return (
    <>
      <Animated.View style={styles.floatingWidget}>
        <BlurView style={styles.blurContainer} blurType="light" blurAmount={10}>
          <TouchableOpacity
            style={styles.widgetButton}
            onPress={() => setIsModalVisible(true)}
            activeOpacity={0.9}
          >
            <View style={styles.widgetContent}>
              <View style={styles.widgetLeft}>
                <View style={styles.itemCountBadge}>
                  <Text style={styles.itemCountText}>{totalItems}</Text>
                </View>
                <View style={styles.widgetTextContainer}>
                  <Text style={styles.widgetTotalText}>{formatPrice(finalTotal)}</Text>
                  <Text style={styles.widgetSubtext}>
                    {deliveryFee === 0 ? "Free delivery" : `+${formatPrice(deliveryFee)} delivery`}
                  </Text>
                </View>
              </View>
              <View style={styles.widgetRight}>
                <Text style={styles.viewCartText}>View Cart</Text>
                <Feather name="chevron-right" size={18} color="#FFFFFF" />
              </View>
            </View>
          </TouchableOpacity>
        </BlurView>
      </Animated.View>

      <Modal
        visible={isModalVisible}
        transparent
        animationType="none"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalBackdrop, { opacity: backdropOpacity }]}>
            <BlurView style={StyleSheet.absoluteFill} blurType="dark" blurAmount={5} />
          </Animated.View>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setIsModalVisible(false)}
          />
          <Animated.View style={[styles.modalContent, { transform: [{ translateY: slideAnim }] }]}>
            <BlurView style={styles.modalBlurContent} blurType="light" blurAmount={10}>
              <SafeAreaView edges={["bottom"]} style={styles.modalSafeArea}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalHeaderLeft}>
                    <Text style={styles.modalTitle}>Cart</Text>
                    <View style={styles.itemCountBadgeHeader}>
                      <Text style={styles.itemCountBadgeText}>{totalItems}</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setIsModalVisible(false)} activeOpacity={0.7} style={styles.closeButton}>
                    <Feather name="x" size={24} color="#111827" />
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={items}
                  keyExtractor={keyExtractor}
                  renderItem={renderCartItem}
                  contentContainerStyle={styles.cartItemsList}
                  showsVerticalScrollIndicator={false}
                />

                <View style={styles.modalFooter}>
                  <View style={styles.modalSummary}>
                    <View style={styles.modalSummaryRow}>
                      <Text style={styles.modalSummaryLabel}>Item Total</Text>
                      <Text style={styles.modalSummaryValue}>{formatPrice(totalPrice)}</Text>
                    </View>
                    <View style={styles.modalSummaryRow}>
                      <Text style={styles.modalSummaryLabel}>Delivery Fee</Text>
                      <Text style={styles.modalSummaryValue}>
                        {deliveryFee === 0 ? <Text style={styles.freeText}>FREE</Text> : formatPrice(deliveryFee)}
                      </Text>
                    </View>
                    <View style={styles.modalTotalRow}>
                      <Text style={styles.modalTotalLabel}>Total</Text>
                      <Text style={styles.modalTotalValue}>{formatPrice(finalTotal)}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.modalCheckoutButton}
                    onPress={handleCheckout}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.modalCheckoutText}>Proceed to Checkout</Text>
                    <Feather name="arrow-right" size={20} color="#111827" style={{ marginLeft: 8 }} />
                  </TouchableOpacity>
                </View>
              </SafeAreaView>
            </BlurView>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  floatingWidget: {
    position: "absolute",
    bottom: 70,
    left: 16,
    right: 16,
    zIndex: 1000,
  },
  blurContainer: {
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "rgba(255, 255, 255, 0.3)",
    elevation: 8,
  },
  widgetButton: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  widgetContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  widgetLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
 
  itemCountText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  widgetTextContainer: {
    flex: 1,
  },
  widgetTotalText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
  },
  widgetSubtext: {
    fontSize: 11,
    fontWeight: "500",
    color: "#111827",
    opacity: 0.8,
    marginTop: 2,
  },
  widgetRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewCartText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalOverlay: {
    flex: 1,
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: height * 0.85,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
    elevation: 20,
  },
  modalBlurContent: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  modalSafeArea: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(0, 0, 0, 0.08)",
  },
  modalHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
  },
  itemCountBadgeHeader: {
    backgroundColor: "#00C853",
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  itemCountBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  closeButton: {
    padding: 4,
  },
  cartItemsList: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  cartItemContainer: {
    flexDirection: "row",
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(0, 0, 0, 0.06)",
  },
  cartItemImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    resizeMode: "contain",
    marginRight: 14,
  },
  cartItemDetails: {
    flex: 1,
    justifyContent: "center",
    paddingRight: 8,
  },
  cartItemName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  cartItemVariant: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6B7280",
    marginBottom: 6,
  },
  cartItemPriceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cartItemPrice: {
    fontSize: 13,
    fontWeight: "500",
    color: "#6B7280",
  },
  cartItemTotal: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  cartItemActions: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    minHeight: 70,
  },
  removeItemButton: {
    padding: 4,
    marginBottom: 4,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  quantityButton: {
    backgroundColor: "#FFD600",
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 18,
  },
  quantityDisplay: {
    width: 36,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderLeftWidth: 0.5,
    borderRightWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    borderTopWidth: 0.5,
    borderTopColor: "rgba(0, 0, 0, 0.08)",
    backgroundColor: "rgba(255, 255, 255, 0.98)",
  },
  modalSummary: {
    marginBottom: 16,
  },
  modalSummaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },
  modalSummaryLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  modalSummaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  freeText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#00C853",
  },
  modalTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingTop: 14,
    borderTopWidth: 0.5,
    borderTopColor: "rgba(0, 0, 0, 0.08)",
  },
  modalTotalLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
  },
  modalTotalValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
  },
  modalCheckoutButton: {
    backgroundColor: "#FFD600",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    elevation: 6,
  },
  modalCheckoutText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: 0.2,
  },
    itemCountBadge: {
    backgroundColor: "#00C853", // Blinkit green
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
    marginRight: 12,
  },

});
