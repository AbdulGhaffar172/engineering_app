import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const HeaderwTitle = ({title}) => {
    const navigation = useNavigation();
  return (
    <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'white', padding:5, borderRadius:30}}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{
            // width:30,
            width:wp('7%'),
            //  height:30,
             height:hp('3.5%'),
              borderRadius:15, backgroundColor:'#F2F2F2', alignItems:'center', justifyContent:'center'}}>
            <AntDesign name="arrowleft" size={20} color="black" />
        </TouchableOpacity>
        <Text style={{color:'black', 
        // fontSize:16,
        fontSize: hp('1.98%'),
             fontWeight:'700', fontFamily: 'Manrope',}}>
            {title}
        </Text>
        <View style={{
            // width:30,
            width:wp('8%'),
            //  height:30,
             height:hp('3.55%'),
              borderRadius:15, backgroundColor:'#F2F2F2', alignItems:'center', justifyContent:'center'}}>
            <Entypo name="dots-three-vertical" size={20} color="black" />
        </View>
      </View>
  )
}

export default HeaderwTitle

const styles = StyleSheet.create({})