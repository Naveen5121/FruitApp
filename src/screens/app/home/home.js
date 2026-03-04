import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../home/comp/header';
import BannerCarousel from './comp/banner';
import PromoBanners from './comp/promoBanners';
import BestSeller from './comp/bestSellerCard';
import FruitsSection from './comp/Fruitsection';
import FestivalCard from './comp/festivalbanner';
import FestivalPromos from './comp/festivalPromos';
import PromoBanners2 from './comp/promobanners2';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Header />
      <BannerCarousel/>
      <PromoBanners/>
      <FestivalCard/>
      <PromoBanners2/>
      <BestSeller/>
      <FruitsSection/>
      <FestivalPromos/>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});