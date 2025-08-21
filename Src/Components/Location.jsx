import { StyleSheet, Text,TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Location = ({icon, title, placeholder, onPress}) => {
  return (
    <View style={{margin:0}}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
        {icon}
          <Text style={{ 
            fontSize: hp('1.75%'),
            fontWeight:'500', marginLeft:10, color:'black', fontFamily: 'Manrope',}}>{title}:</Text>
          </View>
          <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-between',backgroundColor:'#F2F2F2',borderRadius:10,
            // width:'100%',
            width:wp('80%'),
            //  height:48,
             height: hp('5.9%'),
              paddingHorizontal:10,marginTop:10}}>
            
          <TextInput placeholder={placeholder} placeholderTextColor={'#00000080'} style={{backgroundColor:'#F2F2F2',  borderRadius:10, color:'black',
            // width:'80%',
            width:wp('60%'),
            //  height:48,
             height: hp('5.5%'),
              // fontSize:12,
              fontSize: hp('1.5%'),
              fontWeight:'400',
              fontFamily:'Manrope'
               }}/>

            
            <TouchableOpacity style={{ backgroundColor:'#F1F8FF', 
            // width:'20%' ,
            width:wp('15%'),
            // height:20,
            height: hp('2.5%'),
             justifyContent:'center', alignItems:'center', borderRadius:10,
              
              }} onPress={onPress}>
                <Text style={{color:'#90C9FC', fontSize: hp('1.25%'),fontWeight:'500', fontFamily: 'Manrope',
                }}>Open map</Text></TouchableOpacity>
            </View>
          
        </View>
  )
}

export default Location

const styles = StyleSheet.create({})