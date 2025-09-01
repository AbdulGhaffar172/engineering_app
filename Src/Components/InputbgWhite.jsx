import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const InputbgWhite = ({ title, placeholder, value, onChangeText}) => {
  return (
    <View style={{margin:0}}>

    
      <Text style={{fontSize:hp('1.75%'), fontWeight:'500',  color:'black', marginBottom:3, fontFamily:'Manrope'}}>{title}</Text>
      
      <TextInput placeholder={placeholder} placeholderTextColor={'#00000080'} style={{backgroundColor:'white', marginVertical:10, padding:7, borderRadius:12, color:'black',paddingLeft:20, fontSize: hp('1.5%'), fontFamily:'Manrope' , fontWeight:'400', 
        // width:'100%',
        width:wp('70%'),
        //  height:48,
         height: hp('5.3%'),
         }}
         value={value}
         onChangeText={onChangeText}
         />
    </View>
  )
}

export default InputbgWhite

const styles = StyleSheet.create({})