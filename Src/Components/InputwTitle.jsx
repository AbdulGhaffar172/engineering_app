import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const InputwTitle = ({icon, title, placeholder}) => {
  return (
    <View style={{marginTop:10}}>
        <View style={{flexDirection:'row', alignItems:'center'}}>
    {icon}
      <Text style={{
        // fontSize:14,
        fontSize: hp('1.75%'),
         fontWeight:'500',  color:'black', fontFamily: 'Manrope', marginLeft:10}}>{title}:</Text>
      </View>
      <TextInput placeholder={placeholder} placeholderTextColor={'#00000080'} style={{backgroundColor:'#F2F2F2', marginVertical:10, padding:7, borderRadius:10, color:'black', paddingLeft:20,
        //  height:48,
         height: hp('5.9%'),
        //  fontSize: 12,
         fontSize: hp('1.5%'),
         fontWeight:'400',
         fontFamily:'Manrope'
         }}/>
    </View>
  )
}

export default InputwTitle

const styles = StyleSheet.create({})