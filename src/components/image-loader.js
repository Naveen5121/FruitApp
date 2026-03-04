import React, {useState} from 'react';
import {StyleSheet, Image, View} from 'react-native';
import {IMAGES} from '../constants/images';

export default function ImageLoader(props) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [noImage, setNoImage] = useState(false);
  return (
    <>
      {isImageLoading && (
        <View style={[props.style, styles.loader]}>
          <Image source={IMAGES.LOADER} style={{height: 30, width: 30}} />
        </View>
      )}

      <Image
        //  fadeDuration={1000}
        source={{
          uri: noImage
            ? 'https://t4.ftcdn.net/jpg/03/24/14/35/360_F_324143588_Jk9uwkSlhuSEyrGWkuQT7MM6mFbCayIj.jpg'
            : props.image,
        }}
        style={props.style}
        onLoadStart={() => setIsImageLoading(true)}
        onLoadEnd={() => setIsImageLoading(false)}
        onError={() => [setNoImage(true), setIsImageLoading(false)]}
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
