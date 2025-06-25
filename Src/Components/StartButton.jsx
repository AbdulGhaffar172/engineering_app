import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const StartButton = ({title, onPress}) => {
  return (
    <View style={{flex:1, width:'100%' }}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    </View>
  )
}

export default StartButton;

const styles = StyleSheet.create({
    button:{
        // flex:1,
        
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        borderRadius: 12,
        // height: 40,
        height: hp('5%'),
        backgroundColor: '#32546E',
    },
  text: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '600',
    color: 'white',
    fontFamily: 'Manrope',
  },
})