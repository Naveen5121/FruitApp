import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

const PromoCard = ({
  title,
  description,
  highlight,
  image,
  backgroundColor,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.card, { backgroundColor }]}
    >
      {/* LEFT TEXT */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>
          {description}{" "}
          {highlight ? (
            <Text style={styles.highlight}>{highlight}</Text>
          ) : null}
        </Text>
      </View>

      {/* RIGHT IMAGE */}
      <Image source={{ uri: image }} style={styles.image} />
    </TouchableOpacity>
  );
};

export default PromoCard;

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  textContainer: {
    flex: 1,
    paddingRight: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e3d2f",
    marginBottom: 10,
  },

  description: {
    fontSize: 17,
    color: "#2f4f3e",
    lineHeight: 24,
  },

  highlight: {
    fontWeight: "800",
    color: "#1e3d2f",
  },

  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    borderRadius:20,
    
  },
});