import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const CustomButton = ({name, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress}style={{backgroundColor:'#32546E',
    //  width:140,
     width:wp('36%'),
      // height:46,
      height:hp('5.7%'),
       justifyContent:'center', alignItems:'center', borderRadius:10}}>
      <Text style={{color:'white', fontWeight:'600', 
        // fontSize:20,
        fontSize: hp('2.5%'),
         fontFamily: 'Manrope',}}>{name}</Text>
    </TouchableOpacity>
  )
}

export default CustomButton

const styles = StyleSheet.create({})