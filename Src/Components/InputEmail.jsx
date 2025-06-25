import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const InputEmail = ({ placeholder, onchangeText, value }) => {
  return (
    <View>
      <TextInput placeholder={placeholder} keyboardType='email-address' style={styles.input} placeholderTextColor={'black'} 
      onChangeText={onchangeText} value={value}/>
    </View>
  )
}

export default InputEmail

const styles = StyleSheet.create({
  input: {
    // fontSize: 14,
    // height: 56,
    height:hp('6.8%'),
    margin: 10,
    backgroundColor:'#F2F2F2',
    borderRadius: 12,
    paddingHorizontal: 20,
    color: 'black',
    fontWeight: '400',
    fontSize:hp('1.75%'),
    fontFamily: 'Manrope',
  },
})