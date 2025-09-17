import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const CompaniesList = ({ colors, image, title, subtitle, containerColor, onPress , Projectcount}) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[styles.container, { backgroundColor: containerColor }]}>
      <View style={styles.innercontainer}>
        <LinearGradient colors={colors} style={styles.card}>
          {/* <View style={{width:30, height:30, backgroundColor:'#FFFFFF'}}> */}
            <Image
                      source={  { uri: image }  }
                      style={styles.img}
                      resizeMode="cover"
                    />
          {/* </View> */}
        </LinearGradient>

        <View style={styles.textcontainer}>
          <Text style={styles.text1}>{title}</Text>
          <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
          <Text style={styles.text2}>{subtitle}</Text>
          <Text style={styles.text2}>Projects {Projectcount}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CompaniesList;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
  width: wp('82.5%'),
    // height: 60,
    height: hp('7.4%'),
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
    width: wp('10.2%'),
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, 
  },
 
  img: {
    // width: 20,
    width: wp('7%'),
    // height: 20,
    height: hp('3.5%'),
    resizeMode: 'contain',
  },
  textcontainer: {
    marginLeft: 20,
  },
  text1: {
    // fontSize: 14,
    fontSize: wp('3.6%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
  text2: {
    // fontSize: 10,
    fontSize: wp('2.57%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
    width: wp('50%')
  },
});