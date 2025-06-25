import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ResourceTopTabNavigation from '../../Navigations/ResourceTopTabNavigation/ResourceTopTabNavigation';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Resource = ({navigation}) => {
  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle title={'Resource'}/>
      <View style={styles.container}>
        <View style={{flexDirection:'row', }}> 
            <Image source={require('../../Asesst/resourceinfo.png')} style={styles.img} />
        <View style={{marginLeft:10}}>
            <Text style={styles.text1}>
            George
            </Text>
            <Text style={styles.text2}>
            Plumber
            </Text>
            <View style={{flexDirection:'row'}}>
                <MaterialCommunityIcons name="calendar-month-outline" size={8} color="black" style={{alignSelf:'center'}}/>
                <Text style={styles.datetext}>Joining date: 02/02/2025</Text>
            </View>
        </View>
        
        </View>
          <TouchableOpacity style={styles.editButton} onPress={() => {navigation.navigate('AddNewResource')}}>
                      
                      <Text style={styles.editText}>Edit</Text>
                      <AntDesign name="edit" size={10} color="white" />
                    </TouchableOpacity>
        </View>
        <View style={{flex:1, backgroundColor:'white', borderRadius:20}}>
            <ResourceTopTabNavigation/>
        </View>
    </View>
  )
}

export default Resource

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height: 100,
        height: hp('12.5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
        padding: 20,
        elevation: 1,
        flexDirection:'row',
        justifyContent:'space-between',
        // alignItems:'center'

      },
      img:{
        borderColor:'#F2F2F2',
        borderWidth:2,
        borderRadius:30,
        // width: 60,
        width: wp('15%'),
        // height: 60,
        height: hp('7.5%'),
        resizeMode: 'contain',
      },
      editButton: {
        flexDirection: 'row',
        backgroundColor: '#7CAABB',
        justifyContent: 'center',
        alignItems: 'center',
        // width: 56,
        width: wp('14.4%'),
        // height: 20,
        height: hp('2.5%'),
       borderRadius: 5
      },
      editText: {
        color: 'white',
        fontWeight: '500',
        // fontSize: 10,
        fontSize: hp('1.5%'),
        marginRight: 5,
        fontFamily: 'Manrope',
      },
      text1:{
        marginBottom: 5,
        // fontSize: 16,
        fontSize: hp('1.98%'),
        fontWeight: '600',
        color:'black',
        fontFamily: 'Manrope',
      },
      text2:{
        marginBottom: 5,
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '500',
        color:'black',
        fontFamily: 'Manrope',
      },
      datetext:{
        // fontSize: 8,
        fontSize: hp('1.1%'),
        fontWeight: '500',
        marginLeft: 5,
        color:'black',
        fontFamily: 'Manrope',
      },
})