import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Plus = ({onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
        
    <FontAwesome6 name="plus" size={20} color="white"  />
    </TouchableOpacity>
  )
}

export default Plus

const styles = StyleSheet.create({
    container: {
        // width: 40,
        width: wp('10.5%'),
        // height: 40,
        height: hp('4.95%'),

        backgroundColor: '#32546E',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
                
    }
})