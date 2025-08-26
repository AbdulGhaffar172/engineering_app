import { ScrollView, StyleSheet, Text, View, Modal, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import HeaderwTitle from '../../../Components/HeaderwTitle'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AddButton from '../../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TestReport from '../../../Components/TestReport';
import InputbgWhite from '../../../Components/InputbgWhite'
import CustomButton from '../../../Components/CustomButton'
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { TextInput } from 'react-native-gesture-handler';
import DateTimePicker from '@react-native-community/datetimepicker';
const UserProctorTestReport = ({navigation}) => {
    const [sampled, setSampled] = useState('');
const [sampleLocation, setSampleLocation] = useState('');
const [materialAppearance, setMaterialAppearance] = useState('');
const [showSamplePicker, setShowSamplePicker] = useState(false);
const [ref, setRef] = useState('');
  return (
    <View style={{flex:1}}>
    <ScrollView style={{ padding:20, marginBottom:20}} contentContainerStyle={{ flexGrow: 1 }}>
        <HeaderwTitle title="View Report" />
         <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 20, color: 'black', alignSelf: 'center', fontFamily: 'Manrope' }}>
                           Proctor Compaction Test Report
                        </Text>
                         <View style={{ marginTop: 15, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
                                            <View style={{ backgroundColor: '#F2F2F2', borderRadius: 20, padding: 20 }}>
                                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                                    <View style={{ width: wp('25%') }}>
                                                        <Text style={styles.heading}>Project:</Text>
                                                    </View>
                                                    <View>
                                                        <Text style={styles.text}>1022 Hazzard Aventure</Text>
                                                    </View>
                                                </View>
                                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                                    <View style={{ width: wp('25%') }}>
                                                        <Text style={styles.heading}>Contractor:</Text>
                                                    </View>
                                                    <View>
                                                        <Text style={styles.text}>Innovative Investment</Text>
                                                    </View>
                                                </View>
                                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                                    <View style={{ width: wp('25%') }}>
                                                        <Text style={styles.heading}>Superintendent:</Text>
                                                    </View>
                                                    <View>
                                                        <Text style={styles.text}>Andrew Kager</Text>
                                                    </View>
                                                </View>
                                 <View style={{flexDirection:'row', marginBottom:10}}>
                                                <View style={{width: wp('25%')}}>
                                                <Text style={styles.heading}>Field tech:</Text>
                                                </View>
                                                <View>
                                                <Text style={styles.text}>J. Orsini</Text>
                                                </View>
                                            </View>
                                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                                    <View style={{ width: wp('25%') }}>
                                                        <Text style={styles.heading}>Project#:</Text>
                                                    </View>
                                                    <View>
                                                        <Text style={styles.text}>RES25-123</Text>
                                                    </View>
                                                </View>
                                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                                    <View style={{ width: wp('25%') }}>
                                                        <Text style={styles.heading}>Proctor:</Text>
                                                    </View>
                                                    <View>
                                                        <Text style={styles.text}>250001</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>

                                         <View style={{marginVertical:20, backgroundColor:'white', borderRadius:20, padding:20}}>
<View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
  {/* Sample Date */}
  <View style={styles.dateInput}>
    <View
      style={{
        marginBottom: 15,
      }}>
      
      <Text style={styles.Topic}>Sample Date:</Text>
    </View>

    <TouchableOpacity
      style={styles.dateButton}
      onPress={() => setShowSamplePicker(true)}>
      <Text style={styles.dateText}>
        {sampled ? sampled.toLocaleDateString('en-GB') : 'Select Date'}
      </Text>
      <Image
        source={require('../../../Asesst/Calender.png')}
        style={{
          width: wp('4%'),
          height: hp('2%'),
        }}
      />
    </TouchableOpacity>

    {showSamplePicker && (
      <DateTimePicker
        value={sampled || new Date()}
        mode="date"
        display="default"
        onChange={(event, selectedDate) => {
          setShowSamplePicker(Platform.OS === 'ios');
          if (selectedDate) setSampled(selectedDate);
        }}
      />
    )}
  </View>

  {/* Reference No (like your second example) */}
 
</View>


  <Text style={styles.Topic}>
    Sample Location:
  </Text>
  <View style={styles.field}>
    <TextInput
      style={styles.text1}
      placeholder=""
      placeholderTextColor={'#0000004D'}
      value={sampleLocation}
      onChangeText={setSampleLocation}
    />
  </View>

  <Text style={styles.Topic}>
    Field material appearance:
  </Text>
  <View style={styles.field}>
    <TextInput
      style={styles.text1}
      placeholder=""
      placeholderTextColor={'#0000004D'}
      value={materialAppearance}
      onChangeText={setMaterialAppearance}
    />
  </View>
</View>

                                                <View style={{marginBottom:20, alignItems:'center'}}>
                                                <CustomButton name='Submit' onPress={()=> navigation.navigate('UserDrawerNavigation', {
  screen: 'UserBottomTabNavigation',
  params: { screen: 'UserTasks' },
})}/>
                                                </View>
        </ScrollView>
    </View>
  )
}

export default UserProctorTestReport

const styles = StyleSheet.create({
    heading:{
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
     text:{
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '400',
        color: 'black',
        fontFamily: 'Manrope',
    },
    Topic:{
        fontSize: hp('1.75%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
     text1:{
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '400',
        color: 'black',
        fontFamily: 'Manrope',
    },
      field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        paddingHorizontal:15,
        paddingVertical:3,
        marginTop:10,
        marginBottom:10,
    },
      dateButton: {
    // width:120,
    width: wp('80%'),
    height: hp('7%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#F2F2F2',
  },
  dateText: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '400',
    color: '#00000080',
    fontFamily: 'Manrope',
  },
})