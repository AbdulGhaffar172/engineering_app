import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React,{useState} from 'react'
import InvoiceInput from '../../Components/InvoiceInput'
import DateTimePicker from '@react-native-community/datetimepicker';
import Button from '../../Components/Button';
import AddButton from '../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import HeaderwTitle from '../../Components/HeaderwTitle';
const DetailedInvoice = ({navigation}) => {
     
  return (
    <View style={{
     flex:1,
      padding:20

    }}>
      <HeaderwTitle title="Edit Invoice" />
    <View style={{flex:1, backgroundColor:'white', padding:20, marginTop:20, borderRadius:20}}>
      <InvoiceInput title={'Date Of Service'} placeholder={'06/05/2025'}/>
       <InvoiceInput title={'Description'} placeholder={' Asphalt Extraction, Gradution'}/>
         <InvoiceInput title={'Staff'} placeholder={'2214 West Rd Ozone, FL 32703'}/>
          <InvoiceInput title={'Quantity'} placeholder={'02'}/>
          <InvoiceInput title={'Rate'} placeholder={'$22.00'}/>
          <InvoiceInput title={'Sales Tax'} placeholder={'$0.00'}/>
    </View>
    <View style={{
      // width:150,
      width:wp('38%'),
      //  height:30,
       height:hp('5.6%'),
        alignSelf:'center', marginBottom:20 , marginTop:15 }}>
    <Button title={'Next'} onPress={() => navigation.goBack()}/>
        </View>
    </View>
  )
}

export default DetailedInvoice

const styles = StyleSheet.create({
   
})