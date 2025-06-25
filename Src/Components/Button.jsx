import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Button = ({title, onPress}) => {
  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    </View>
  )
}

export default Button;

const styles = StyleSheet.create({
    button:{
        // flex:1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        borderRadius: 12,
        // height: 48,
        height: hp('5.9%'),
        backgroundColor: '#32546E',

    },
  text: {
    // fontSize: 22,
    fontSize:hp('2.7%'),
    fontWeight: '700',
    color: 'white',
    // padding: 10,
   fontFamily: 'Manrope',
    
  },
})