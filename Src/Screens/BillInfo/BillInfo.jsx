import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React,{useState} from 'react'
import InvoiceInput from '../../Components/InvoiceInput'
import DateTimePicker from '@react-native-community/datetimepicker';
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const BillInfo = ({navigation}) => {
     
  return (
    <View style={{
      // height:'75%',
      height:hp('61.5%'),
      }} >
    <View style={{flex:1, backgroundColor:'white', padding:20, marginTop:20, borderRadius:20}}>
      <InvoiceInput title={'Company Name'} placeholder={'Prestige Contracting Company'}/>
       <InvoiceInput title={'Phone Number'} placeholder={'(123) 456-7890'}/>
        <InvoiceInput title={'E-mail'} placeholder={'JohnDoe@gmail.com'}/>
         <InvoiceInput title={'Location'} placeholder={'2250 Westlake Blvd, Austin, TX 78758'}/>
          
          
    </View>
    <View style={{
     // width:150,
           width:wp('38%'),
           //  height:40,
            height:hp('5%'),
        alignSelf:'center', marginVertical:20,  }}>
    <Button title={'Next'} onPress={ () => navigation.goBack()}/>
        </View>
    </View>
  )
}

export default BillInfo

const styles = StyleSheet.create({
      dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: 15,
  },
  dateInput: {
    
    // width: '48%',
  },
  label: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    color: 'black',
    fontWeight:'500',
   
  },
  label1:{
    //  fontSize: 15,
     fontSize:hp('1.85%'),
    color: 'black',
    fontWeight:'600',
  },
  dateButton: {
    // width:120,
    width:wp('30.5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#F2F2F2',
  },
  dateText: {
    // fontSize: 12,
    fontSize:hp('1.5%'),
    fontWeight:'400',
    color:'#00000080'
  },
})