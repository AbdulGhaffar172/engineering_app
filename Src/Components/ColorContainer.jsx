import { StyleSheet, Text, View } from 'react-native'
import React from 'react';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ColorContainer = ({backgroundColor,title}) => {
  return (
    
   <View style={styles.colorcontainer}>
             <View style={{...styles.color,backgroundColor:backgroundColor}}>
               
             </View>
             <Text style={styles.colortext}>{title}</Text>
           </View>
           
  )
}

export default ColorContainer

const styles = StyleSheet.create({
    colorcontainer:{
        // marginTop:5,
        marginTop:hp('0.5%'),
        // width:'50%',
        width: wp('45%'),
        // height: 20,
        height: hp('2.5%'),
        backgroundColor:'white',
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: wp('10%'),
        // padding: 10,
        // justifyContent:'space-between',
      },
      color:{

        // width:17,
        width: wp('4.3%'),
        // height:17,
        height: hp('2.1%'),
        // backgroundColor:'#1EBC83'
      },
      colortext:{
        // fontSize:12,
        fontSize: wp('3.1%'),
        fontWeight: '500',
        color:'black',
        marginLeft:13,
        fontFamily: 'Manrope',
      }
})