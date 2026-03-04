import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";


if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

export default function PaymentScreen({navigation}) {
  const [selected, setSelected] = useState(null);
  const amount = 30;

  const toggleOption = (key) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelected(selected === key ? null : key);
  };

  const PayButton = () => (
    <View style={styles.payContainer}>
      <TouchableOpacity style={styles.payButton} onPress={() => navigation.navigate("OrderSuccess")}>
        <Text style={styles.payText}>Pay ₹{amount}</Text>
      </TouchableOpacity>
    </View>
  );

  const Radio = (active) => (
    <View style={styles.radioOuter}>
      {active && <View style={styles.radioInner} />}
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>

        <View style={{ marginLeft: 12 }}>
          <Text style={styles.headerTitle}>Payment Options</Text>
          <Text style={styles.subText}>
            Order Amount: ₹{amount} •{" "}
            <Text style={styles.viewDetails}>View Details</Text>
          </Text>
        </View>
      </View>

      {/* UPI */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>UPI</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("upi")}
        >
          <Text style={styles.optionText}>Pay by Any UPI app</Text>
          {Radio(selected === "upi")}
        </TouchableOpacity>

        {selected === "upi" && <PayButton />}

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("addUpi")}
        >
          <View style={styles.rowLeft}>
            <Feather name="edit-3" size={18} color="#0A5C36" />
            <Text style={[styles.optionText, { marginLeft: 8 }]}>
              Add UPI ID
            </Text>
          </View>
          <Feather name="chevron-right" size={20} />
        </TouchableOpacity>

        {selected === "addUpi" && <PayButton />}
      </View>

      {/* CARDS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Cards</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("card")}
        >
          <View style={styles.rowLeft}>
            <Feather name="credit-card" size={18} />
            <Text style={[styles.optionText, { marginLeft: 8 }]}>
              Credit / Debit Cards
            </Text>
          </View>
          <Feather name="chevron-right" size={20} />
        </TouchableOpacity>

        {selected === "card" && <PayButton />}
      </View>

      {/* WALLETS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Wallets</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("wallet")}
        >
          <View style={styles.rowLeft}>
            <Feather name="credit-card" size={18} />
            <Text style={[styles.optionText, { marginLeft: 8 }]}>
              Amazon Pay Balance
            </Text>
          </View>
          {Radio(selected === "wallet")}
        </TouchableOpacity>

        {selected === "wallet" && <PayButton />}

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("otherWallet")}
        >
          <View style={styles.rowLeft}>
            <Feather name="briefcase" size={18} />
            <Text style={[styles.optionText, { marginLeft: 8 }]}>
              Other Wallets
            </Text>
          </View>
          <Feather name="chevron-right" size={20} />
        </TouchableOpacity>

        {selected === "otherWallet" && <PayButton />}
      </View>

      {/* PAY ON DELIVERY */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Other</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => toggleOption("cod")}
        >
          <View style={styles.rowLeft}>
            <Feather name="truck" size={18} />
            <Text style={[styles.optionText, { marginLeft: 8 }]}>
              Pay on Delivery
            </Text>
          </View>
          {Radio(selected === "cod")}
        </TouchableOpacity>

        {selected === "cod" && <PayButton />}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFE6",
    padding: 16,
  },

  header: {
    marginTop:25,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  subText: {
    color: "#666",
    marginTop: 2,
  },

  viewDetails: {
    color: "#0A5C36",
    fontWeight: "500",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },

  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  optionText: {
    fontSize: 15,
    color: "#222",
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#0A5C36",
    justifyContent: "center",
    alignItems: "center",
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0A5C36",
  },

  payContainer: {
    marginTop: 10,
  },

  payButton: {
    backgroundColor: "#0A5C36",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },

  payText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});