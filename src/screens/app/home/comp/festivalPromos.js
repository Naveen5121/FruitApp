import React from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import PromoCard from "./promocard";

const FestivalPromos = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ padding: 16 }}>
        <PromoCard
          title="Refer a friend & get rewards"
          description="You choose a gift worth upto "
          highlight="₹500."
          image="https://media.istockphoto.com/id/1485407740/vector/3d-high-five-hands-with-confetti.jpg?s=612x612&w=0&k=20&c=h4ngFgfHT6YHHtjROem4BPYy6X87BrfsSkOTX_oQiiU="
          backgroundColor="#BFD8C2"
        />

        <PromoCard
          title="Return your bag with your next order"
          description="Our planet has enough to carry, let's lighten its load."
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLFJe_UbedPMzeoz3IEqcAYrQTk_ia-v2Rvw&s"
          backgroundColor="#CFE3D4"
        />
      </View>
    </SafeAreaView>
  );
};

export default FestivalPromos;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EFE7",
  },
});