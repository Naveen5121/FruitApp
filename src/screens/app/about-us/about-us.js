import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../../constants/colors';
import styles from './style'; // your separate style file

export default function AboutUs({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.WHITE }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>About Us</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={COLORS.BLACK} />
        </TouchableOpacity>
      </View>

      {/* BODY */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 30, paddingHorizontal: 18 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.info}>Welcome to Fruit Basket!</Text>
          <Text style={styles.info}>
            At Fruit Basket, we are passionate about providing you with the freshest
            and highest quality fruits, fruits, and grocery products. Our goal is to
            make your shopping experience convenient, enjoyable, and sustainable.
          </Text>
          <Text style={styles.info}>
            What sets Fruit Basket apart is our commitment to promoting healthy and
            sustainable living. We believe that the food we eat plays a crucial role
            in our overall well-being and the well-being of the planet. That's why
            we carefully source our products from local farmers and trusted
            suppliers who share our values.
          </Text>
          <Text style={styles.info}>
            With our user-friendly app, you can browse through a wide range of fresh
            produce, pantry staples, and specialty items. We have carefully curated
            our selection to cater to different dietary needs and preferences,
            ensuring that there is something for everyone. Whether you're a vegan, 
            or simply looking to incorporate more plant-based options into your
            diet, Fruit Basket has got you covered.
          </Text>
          <Text style={styles.info}>
            Shopping with Fruit Basket is not just about convenience, but also about
            making a positive impact. By choosing our app, you are supporting
            sustainable agriculture and reducing food waste. We work closely with
            local farmers and strive to minimize packaging waste throughout our
            supply chain. Our commitment to sustainability extends to our delivery
            practices as well, with eco-friendly packaging and efficient delivery
            routes to reduce our carbon footprint.
          </Text>
          <Text style={styles.info}>
            We understand that your time is valuable, which is why we offer a
            seamless and efficient ordering process. With just a few taps on your
            phone, you can create your shopping list, schedule deliveries, and even
            set up recurring orders. Our dedicated team of personal shoppers ensures
            that your groceries are handpicked with care and delivered to your
            doorstep at your convenience.
          </Text>
          <Text style={styles.info}>
            At Fruit Basket, we believe in building a community that shares a love for
            healthy, delicious food. That's why we provide recipes, cooking tips,
            and nutritional information to inspire you to create tasty meals with
            your fresh ingredients. We also welcome your feedback and suggestions as
            we continuously strive to improve our services and meet your needs.
          </Text>
          <Text style={styles.info}>
            Join us on the journey towards a healthier, more sustainable future.
            Download the Fruit Basket app today and experience the joy of shopping for
            fresh, wholesome groceries right at your fingertips. Together, let's
            make a difference one meal at a time.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
