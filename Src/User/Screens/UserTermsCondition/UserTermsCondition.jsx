import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HeaderwTitle from '../../../Components/HeaderwTitle';
const UserTermsCondition = () => {
  return (
    <View style={{flex:1, padding:20}}>
        <HeaderwTitle title="Terms & Conditions" />
        <View style={{flex:1, marginTop:20, backgroundColor:'white', borderRadius:20, padding:10}}>
            <Text style={styles.heading}>
                1. Information We Collect
            </Text>
            <Text style={styles.text}>
                We may collect the following types of information:
            </Text>
            <View style={{marginLeft:20}}>
                <Text style={styles.text}>
                    a. Personal Information
                </Text>
                <Text style={styles.text}>
                    b. Usage Information
                </Text>
                <Text style={styles.text}>
                    c. Device Information
                </Text>
            </View>
        </View>
    </View>
  )
}

export default UserTermsCondition

const styles = StyleSheet.create({
    heading: {
        fontSize: hp('2%'),
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
        
    },
    text: {
        fontSize: hp('1.5%'),
        fontWeight: '400',
        color: 'black',
        fontFamily: 'Manrope',
        
    }
})