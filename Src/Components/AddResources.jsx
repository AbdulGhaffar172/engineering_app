import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign'; // You need to install this if not already
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const AddResources = ({ colors, image, title, subtitle, containerColor }) => {
  const [checked, setChecked] = useState(false);

  const toggleCheckbox = () => {
    setChecked(!checked);
  };

  return (
    <View style={styles.wrapper}>
      {/* Custom Checkbox */}
      <TouchableOpacity activeOpacity={0.7} onPress={toggleCheckbox} style={styles.checkboxContainer}>
        <View style={styles.checkboxOuter}>
          {checked && (
            <View style={styles.checkboxInner}>
              <AntDesign name="check" size={15} color="black" />
            </View>
          )}
        </View>
     

      {/* Info Container */}
      <View style={[styles.container, { backgroundColor: containerColor }]}>
        <View style={styles.innercontainer}>
          <LinearGradient colors={colors} style={styles.card}>
            <Image source={image} style={styles.img} />
          </LinearGradient>

          <View style={styles.textcontainer}>
            <Text style={styles.text1}>{title}</Text>
            <Text style={styles.text2}>{subtitle}</Text>
          </View>
        </View>
      </View>
      </TouchableOpacity>
    </View>
  
  );
};

export default AddResources;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkboxContainer: {
  
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',

    
  },
  checkboxOuter: {
    width: wp('5%'),
    height: hp('2.5%'),
    // width:22,
    // width: 22,
    // height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    // height: 60,
    height: hp('7.65%'),
    borderRadius: 11,
    justifyContent: 'center',
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  card: {
    width: wp('10.2%'),
    // width: 40,
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  img: {
   width: wp('7.5%'),
    // height: 30,
    height: hp('3.6%'),
    // width: 20,
    // height: 20,
    resizeMode: 'contain',
  },
  textcontainer: {
    marginLeft: 20,
    

  },
  text1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
   
  },
  text2: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginTop: 5
  },
});
 