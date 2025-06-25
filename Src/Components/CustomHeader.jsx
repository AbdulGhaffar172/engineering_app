import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput} from 'react-native'
import React, { useState } from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';



const CustomHeader = () => {
    const navigation = useNavigation();
  return (
    <View>
       <View style={styles.menu}>
              <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Image source={require('../Asesst/Group.png')} style={styles.img} />
              </TouchableOpacity>
              
              {/* <View style={styles.field}> */}
                <View style={styles.imgcontainer}>
                <Image source={require('../Asesst/image.png')} style={ styles.dpfield} />

              {/* </View> */}
              </View>
              <View style={{
                // width:'50%',
                width:wp('45%'),
                // height:30,
                height:hp('3.81%'),
                }}>
              <TextInput placeholder='Search'   placeholderTextColor={'#00000080'} style={styles.searchfield}/>
              </View>
              <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between'}}>
                <TouchableOpacity style={styles.searchcontainer}>
                  <AntDesign name="search1" size={20} color="black" style={{alignSelf:'center'}}/>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.searchcontainer}>
                    <Ionicons name="notifications-outline" size={20} color="black" style={{alignSelf:'center'}}/>
                    </TouchableOpacity>
              </View>
              {/* </View> */}
             
              </View>
    </View>
  )
}

export default CustomHeader

const styles = StyleSheet.create({
    menu: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // marginTop: 10,
      },
      img: {
        // width: 20,
        width: wp('4.5%'),
        // height: 18,
        height: hp('2%'),
        resizeMode: 'contain',
      },
      searchfield:{
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '400',
        // width:'100%',
        width: wp('45%'),
        backgroundColor: 'white',
        // height: 30,
        // lineHeight:20,
        borderRadius: 20,
        paddingHorizontal: 15,
        justifyContent:'center',
        alignItems:'center',
        paddingTop:7,
        paddingBottom:7,
        // marginLeft: 10,
        color:'black',
      },
      imgcontainer:{
        // width: 30,
        width: wp('7.5%'),
        // height: 30,
        height: hp('3.5%'),
        backgroundColor: 'white',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    
        borderWidth: 1, 
        borderColor: 'white',
        padding: 5,
        marginHorizontal:10,
      },
      dpfield: {
        // width: 20,
        width: wp('5%'),
        // height: 20,
        height: hp('2.5%'),
        borderRadius: 10,
        resizeMode: 'contain',
        padding: 5,
        // backgroundColor: '#F2F2F2',
        justifyContent: 'center',
        alignItems: 'center',
      
      },
      text:{
        // fontSize: 12,
        fontSize: wp('3.1%'),
        fontWeight: '600',
        color:'#000000',
      },
      searchcontainer:{
        // width: 30,
         width: wp('7.55%'),
        // height: 30,
        height: hp('3.48%'),
        backgroundColor: 'white',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 15,
      },
})