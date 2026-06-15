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
import SeasonBestPick from './comp/seasonbestpick'
import ShopByType from './comp/shopbytype';
import HandPicked from './comp/handpicked';
import Beverages from './comp/beverages';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Header />
      <SeasonBestPick/>
      <BannerCarousel/>
      <ShopByType/>
      <HandPicked/>
      <BannerCarousel/>
      <BestSeller/>
      <PromoBanners/>
      <Beverages/>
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