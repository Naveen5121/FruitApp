import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import styles from './style';
import {ScrollView} from 'react-native';
import {Linking} from 'react-native';
import ActivityLoader from '../../../components/activity-loader';
import API from '../../../actions/api';
import AlertMsg from '../../../components/alert-msg';
import {IMAGES} from '../../../constants/images';

export default function ContactUs() {
  const [isLoading, setIsLoading] = useState(true);
  const [contact, setContact] = useState({});

  async function fetchData(props) {
    try {
      const data = await API.getContactDetails();

      // console.log(data);

      if (data.success === 'true') {
        setContact(data.extraData.support);
        setIsLoading(false);
      } else {
        AlertMsg('Something went wrong');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return <ActivityLoader />;
  }

  return (
    <>
      <ScrollView style={styles.container}>
        <View style={styles.contentContainer}>
          <Image source={IMAGES.LOGO} style={styles.image} />
          <Text style={styles.heading}>We are here to help you!</Text>

          <Text style={styles.listTitle}>Customer Care No.</Text>

          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:+${9971152953}`)}>
            <Text style={styles.subHeading}>9971152953</Text>
          </TouchableOpacity>
          <View style={{marginVertical: 12.5}} />

          <View style={{marginVertical: 12.5}} />
          <Text style={styles.listTitle}>Email us on</Text>
          <TouchableOpacity
            onPress={() => Linking.openURL(`mailto:${'info@fruitwalah.com'}`)}>
            <Text style={styles.subHeading}>info@fruitwalah.com</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}
