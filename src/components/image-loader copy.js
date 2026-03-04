import React, {useState} from 'react';
import {StyleSheet, Image, View} from 'react-native';
import {ICONS} from '../constants/icons';
import {IMAGES} from '../constants/images';

export default function ImageLoader(props) {
  const [isImageLoading, setIsImageLoading] = useState(true);

  return (
    <>
      {isImageLoading && (
        <View style={[props.style, styles.loader]}>
          <Image source={IMAGES.LOADER} style={{height: 60, width: 60}} />
        </View>
      )}

      <Image
        source={{uri: props.image}}
        style={props.style}
        onLoadStart={() => setIsImageLoading(true)}
        onLoadEnd={() => setIsImageLoading(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  loader: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
