import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import BestSeller from "../home/comp/bestSellerCard";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import PromoBanners2 from "../home/comp/promobanners2";
import Missing from '../home/comp/missing';

export default function CartScreen({ navigation }) {

  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>

        <View>
          <Text style={styles.deliveryText}>Delivery in 38 mins</Text>
          <Text style={styles.addressText}>Home • 500018</Text>
        </View>

        <Feather name="chevron-down" size={20} color="#000" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >

        {/* REVIEW ITEMS */}
        <View style={styles.card}>
          <View style={styles.reviewHeader}>
            <Text style={styles.sectionTitle}>Review items</Text>
            <Text style={styles.itemCount}>1 item</Text>
          </View>

          <View style={styles.itemRow}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300",
              }}
              style={styles.itemImage}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>Desi Tomato</Text>
              <Text style={styles.itemWeight}>500 g</Text>
            </View>

            <View style={styles.qtyBox}>
              <Text style={styles.qtyBtn}>-</Text>
              <Text style={styles.qtyNumber}>1</Text>
              <Text style={styles.qtyBtn}>+</Text>
            </View>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.oldPrice}>₹15</Text>
            <Text style={styles.newPrice}>₹12</Text>
          </View>
        </View>

        {/* MISSED SOMETHING */}
        <View style={styles.lightCard}>
          <Text style={styles.missedText}>
            Missed something?{" "}
            <Text style={styles.addMore}>Add more items</Text>
          </Text>
        </View>

        <Missing />
        <PromoBanners2/>
        <BestSeller/>

        {/* BILL */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>YOUR BILL</Text>

          <View style={styles.billRow}>
            <Text>Items total</Text>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.oldPrice}>₹15</Text>
              <Text style={styles.billValue}> ₹12</Text>
            </View>
          </View>

          <View style={styles.billRow}>
            <Text>Delivery Fee</Text>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.oldPrice}>₹25</Text>
              <Text style={styles.billValue}> ₹9</Text>
            </View>
          </View>

          <View style={styles.billRow}>
            <Text>Handling Fee</Text>
            <Text style={styles.billValue}>₹9</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.billRow}>
            <Text style={styles.grandText}>Grand total</Text>
            <Text style={styles.grandText}>₹30</Text>
          </View>

          <View style={styles.savingBox}>
            <Text style={styles.savingText}>
              You are saving ₹19 on this order
            </Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* BOTTOM BAR */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom + 10 },
        ]}
      >
        <View>
          <Text style={styles.bottomPrice}>₹30</Text>
          <Text style={styles.viewBreakup}>View Breakup</Text>
        </View>

        <TouchableOpacity
          style={styles.addressButton}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.addressButtonText}>Proceed To Pay</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3EFE7",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingBottom: 14,
    backgroundColor: "#F3EFE7",
    marginTop:-20,
  },

  deliveryText: {
    fontWeight: "600",
  },

  addressText: {
    fontSize: 12,
    color: "#555",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
  },

  lightCard: {
    backgroundColor: "#EDEBE6",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },

  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  sectionTitle: {
    fontWeight: "600",
    fontSize: 16,
  },

  itemCount: {
    fontSize: 13,
    color: "#555",
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },

  itemName: {
    fontWeight: "600",
  },

  itemWeight: {
    fontSize: 12,
    color: "#777",
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  qtyBtn: {
    fontSize: 18,
    paddingHorizontal: 6,
  },

  qtyNumber: {
    fontWeight: "600",
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },

  oldPrice: {
    textDecorationLine: "line-through",
    color: "#888",
    marginRight: 6,
  },

  newPrice: {
    fontWeight: "600",
  },

  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  billValue: {
    fontWeight: "500",
  },

  grandText: {
    fontSize: 16,
    fontWeight: "700",
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginVertical: 12,
  },

  savingBox: {
    backgroundColor: "#DDE8DE",
    padding: 10,
    borderRadius: 10,
    marginTop: 12,
  },

  savingText: {
    color: "#1b5e20",
    fontSize: 12,
    textAlign: "center",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bottomPrice: {
    fontSize: 20,
    fontWeight: "700",
  },

  viewBreakup: {
    color: "#1b5e20",
    fontSize: 12,
  },

  addressButton: {
    backgroundColor: "#0B4D2B",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
  },

  addressButtonText: {
    color: "#fff",
    fontWeight: "600",
  },

});