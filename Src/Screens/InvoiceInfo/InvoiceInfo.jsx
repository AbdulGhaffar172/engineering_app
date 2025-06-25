import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React,{useState} from 'react'
import InvoiceInput from '../../Components/InvoiceInput'
import DateTimePicker from '@react-native-community/datetimepicker';
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const InvoiceInfo = ({navigation}) => {
     const [fromDate, setFromDate] = useState(new Date());
      const [toDate, setToDate] = useState(new Date());
      const [showFromPicker, setShowFromPicker] = useState(false);
      const [showToPicker, setShowToPicker] = useState(false);
  return (
    <ScrollView style={{flexGrow:1}} showsVerticalScrollIndicator={false}>
    <View style={{flex:1, backgroundColor:'white', padding:20, marginTop:20, borderRadius:20}}>
      <InvoiceInput title={'Name'} placeholder={'John Doe'}/>
       <InvoiceInput title={'Phone Number'} placeholder={'(123) 456-7890'}/>
        <InvoiceInput title={'E-mail'} placeholder={'JohnDoe@gmail.com'}/>
         <InvoiceInput title={'Website'} placeholder={'www.example.com'}/>
          <InvoiceInput title={'Location'} placeholder={'2250 Westlake Blvd, Austin, TX 78758'}/>
           <InvoiceInput title={'Project no:'} placeholder={'0001'}/>
           <View>
            <View>

            </View>
            <View>
                 <View style={styles.dateRow}>
              <View style={styles.dateInput}>
                 <View style={{flexDirection:'row', alignItems:'center',  marginBottom: 15, }}>
                <Image source={require('../../Asesst/Calender.png')} style={{
                  // width:20,
                  width:wp('5%'),
                  //  height:21,
                   height:hp('2.5%'),
                    marginRight:10}} />
                <Text style={styles.label}>From</Text>
                </View>
            
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowFromPicker(true)}
                >
                
                  
                  <Text style={styles.dateText}>
                    {fromDate.toLocaleDateString('en-GB')}
                  </Text>
                  <Image source={require('../../Asesst/Calender.png')} style={{
                    // width:15.5,
                    width:wp('3.9%'),
                    // height:16,
                    height:hp('1.98%')
                     }} />
                </TouchableOpacity>
                {showFromPicker && (
                  <DateTimePicker
                    value={fromDate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowFromPicker(Platform.OS === 'ios');
                      if (selectedDate) setFromDate(selectedDate);
                    }}
                  />
                )}
              </View>

              <View style={styles.dateInput}>
                <View style={{flexDirection:'row', alignItems:'center',marginBottom: 15, }}>
                <Image source={require('../../Asesst/Calender.png')} style={{
                  // width:20,
                  width:wp('5%'),
                  //  height:21,
                   height:hp('2.5%'),
                    marginRight:10, }} />
                <Text style={styles.label}>To</Text>
                </View>
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowToPicker(true)}
                >
                  <Text style={styles.dateText}>
                    {toDate.toLocaleDateString('en-GB')}
                  </Text>
                  <Image source={require('../../Asesst/Calender.png')} style={{
                    // width:15.5,
                    width:wp('3.9%'),
                    // height:16,
                    height:hp('1.98%')
                     }} />
                </TouchableOpacity>
                {showToPicker && (
                  <DateTimePicker
                    value={toDate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowToPicker(Platform.OS === 'ios');
                      if (selectedDate) setToDate(selectedDate);
                    }}
                  />
                )}
              </View>
            </View>
            </View>
           </View>
    </View>
    <View style={{
      // width:150,
      width:wp('38%'),
      //  height:40,
       height:hp('5%'),
        alignSelf:'center', marginVertical:20,  }}>
    <Button title={'Next'} onPress={() => navigation.goBack()}/>
        </View>
    </ScrollView>
  )
}

export default InvoiceInfo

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