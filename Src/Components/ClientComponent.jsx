import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ClientComponent = ({ colors, image, title,ranktitle, subtitle, containerColor,  onPress }) => {
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={[styles.container, { backgroundColor: containerColor }]}>
      <View style={styles.innercontainer}>
        <LinearGradient colors={colors} style={styles.card}>
          
       <Image
  source={
    image && typeof image === "string"
      ? { uri: image }
      : null
  }
  style={styles.img}
  resizeMode="cover"
/>






          
        </LinearGradient>

        <View style={styles.textcontainer}>
          <Text style={styles.text1}>{title}</Text>
          <Text style={styles.text2}>{ranktitle}</Text>
          <Text style={styles.text3}>{subtitle}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ClientComponent;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('79.7%'),
    // height: 70,
    height: hp('8.65%'),
    borderRadius: 11,
    justifyContent: 'center',
    marginBottom: 15,
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  card: {
    // width: 40,
    width: wp('10%'),
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
 
  img: {
    // width: 30,
    width: wp('7.9%'),
    // height: 30,
    height: hp('3.7%'),
    resizeMode: 'contain',
  },
  textcontainer: {
    marginLeft: 20,
  },
  text1: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
  },
  text2: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginVertical: 5,
  },
  text3:{
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
  }
    
});