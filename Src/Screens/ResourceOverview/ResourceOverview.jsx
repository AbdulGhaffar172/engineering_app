import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/Fontisto';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const ResourceOverview = () => {
  return (
    <View style={{flex:1, backgroundColor:'white', borderStartEndRadius:20, borderEndEndRadius:20}}>
      <View style={styles.container}>
            <Text style={styles.heading}>Personal info</Text>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <AntDesign name="email" size={17} color="black" />
                    <Text style={styles.text1}>E-mail:</Text>
                </View>
                <Text style={styles.text}>george202@gmail.com</Text>
            </View>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <SimpleLineIcons name="phone" size={17} color="black" />
                    <Text style={styles.text1}>Contact Number:</Text>
                </View>
                <Text style={styles.text}>1234565778</Text>
            </View>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <MaterialCommunityIcons name="phone-plus" size={17} color="black" />
                    <Text style={styles.text1}>Emergency number:</Text>
                </View>
                <Text style={styles.text}>(021) 1234567</Text>
            </View>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <Image source={require('../../Asesst/role.png')} style={{width:15, height:20,}} />
                    <Text style={styles.text1}>Role:</Text>
                </View>
                <Text style={styles.text}>Plumber</Text>
            </View>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <Octicons name="briefcase" size={17} color="black" />
                    <Text style={styles.text1}>Designation:</Text>
                </View>
                <Text style={styles.text}>Lab Inspection</Text>
            </View>

            
      </View>
    </View>
  )
}

export default ResourceOverview

const styles = StyleSheet.create({
    container: {
      backgroundColor: '#F2F2F2',
    //   height: 230,
      height: hp('28.5%'),
    //   marginTop: 20,
      marginHorizontal: 20,
      borderRadius: 15,
      padding: 15,
    },
    text:{
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '400',
        color: '#000000B2',
        fontFamily: 'Manrope',
    },
    text1:{
        marginLeft:10,
        // fontSize: 14,
        fontSize: hp('1.75%'),
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
    heading: {
        // fontSize: 16,
        fontSize: hp('1.98%'),
        fontWeight: '500',
        color: 'black',
        marginBottom: 5,
        fontFamily: 'Manrope',
    },
})