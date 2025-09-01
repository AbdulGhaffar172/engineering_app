import { ScrollView, StyleSheet, Text, View, Modal, FlatList, TouchableOpacity, TextInput } from 'react-native'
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
import Button from '../../../Components/Button';
import { Dropdown } from 'react-native-element-dropdown';


const data = [
  { id: 1,
        Test: '1',
        Location: 'Retention Pond Area',
        Elev: '( )', 
        Moist:'11.5',
        Dens: '115.0',
        Compact: '0.0',
        Required: '95.4',
        Status: 'Fail' },
    { id: 2,
        Test: '1',
        Location: 'Retention Pond Area',
        Elev: '( )', 
        Moist:'11.5',
        Dens: '115.0',
        Compact: '0.0',
        Required: '95.4',
        Status: 'Pass' 
    },
    { id: 2,
        Test: '1',
        Location: 'Retention Pond Area',
        Elev: '( )', 
        Moist:'11.5',
        Dens: '115.0',
        Compact: '0.0',
        Required: '95.4',
        Status: 'Pass' 
    },
    
    
       
]
const UserReport = ({navigation}) => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [isModalVisible1, setModalVisible1] = useState(false);
     const [selectedPin, setSelectedPin] = useState(null);
       const [maxDensity, setMaxDensity] = useState('');
  const [optMoisture, setOptMoisture] = useState('');

   const [location, setLocation] = useState('');
    const [elev, setElev] = useState('');
     const [Moisture, setMoisture] = useState('');
      const [Density, setDensity] = useState('');

      // Inside UserReport component

const [testResults, setTestResults] = useState([]);  // instead of fixed data array

const handleSaveTest = () => {
  console.warn('location', location);
  console.warn('location', elev);
  console.warn('location', Moisture);
  console.warn('location', Density);
  if (!Density || !maxDensity) return;

  // Calculate compact %
  const compact = ((parseFloat(Density) / parseFloat(maxDensity)) * 100).toFixed(1);

  const required = 95.0;
  const status = parseFloat(compact) >= required ? "Pass" : "Fail";

  const newEntry = {
    id: Date.now(),   // unique id
    Test: (testResults.length + 1).toString(),
    Location: location,
    Elev: elev,
    Moist: Moisture,
    Dens: Density,
    Compact: compact,
    Required: required.toString(),
    Status: status
  };

  setTestResults([...testResults, newEntry]);

  // Clear inputs
  setLocation('');
  setMoisture('');
  setDensity('');
  setElev('');

  setModalVisible1(false);
};


 const pincodes = [
    { 
      label: '250001(Dark gray / brown silty)', 
      value: '250001(Dark gray / brown silty)', 
      maxDensity: '120.5', 
      optMoisture: '12.3' 
    },
    { 
      label: '250002(Light gray / brown silty)', 
      value: '250002(Light gray / brown silty)', 
      maxDensity: '118.0', 
      optMoisture: '11.8' 
    },
  ];


    const handleProctorSelect = (item) => {
    setSelectedPin(item.value);
    setMaxDensity(item.maxDensity);
    setOptMoisture(item.optMoisture);
  };
  return (
    <View style={{flex:1}}>
    <ScrollView style={{flex:1, padding:20}} nestedScrollEnabled={true} contentContainerStyle={{ flexGrow: 1 }}>
        <HeaderwTitle title="Report" />
         <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 20, color: 'black', alignSelf: 'center', fontFamily: 'Manrope' }}>
                           Field Density Report
                        </Text>
        <View style={{ marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <View style={{ backgroundColor:'#F2F2F2', borderRadius:20, padding:20}}>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Project:</Text>
                </View>
                <View>
                <Text style={styles.text}>Lakeside Plaza Expension</Text>
                </View>
            </View>
             <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Address:</Text>
                </View>
                <View>
                <Text style={styles.text}>12345 ShoreLine Dr., Orlando, FL </Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Date:</Text>
                </View>
                <View>
                <Text style={styles.text}>01/01/2023</Text>
                </View>
            </View>
            {/* <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Contractor:</Text>
                </View>
                <View>
                <Text style={styles.text}>Horizon contruction company</Text>
                </View>
            </View> */}
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Project No:</Text>
                </View>
                <View>
                <Text style={styles.text}>LPX_202503</Text>
                </View>
            </View>
            {/* <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Client:</Text>
                </View>
                <View>
                <Text style={styles.text}>Horizon Construction Group</Text>
                </View>
            </View> */}
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Suprintendent:</Text>
                </View>
                <View>
                <Text style={styles.text}>J.Danials</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Permit Agency:</Text>
                </View>
                <View>
                <Text style={styles.text}>Orange Country Development</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Permit No:</Text>
                </View>
                <View>
                <Text style={styles.text}>OC_4578932</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Technician:</Text>
                </View>
                <View>
                <Text style={styles.text}>Mr. Cartor</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Proctor No:</Text>
                </View>
                <View>
                <Text style={styles.text}>PCT_12345</Text>
                </View>
            </View>
            {/* <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Max.Dry Density:</Text>
                </View>
                <View>
                <Text style={styles.text}>120.5</Text>
                </View>
            </View> */}
            {/* <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Opt. Moisture(%):</Text>
                </View>
                <View>
                <Text style={styles.text}>12.3</Text>
                </View>
            </View> */}
            
            </View>
        </View>
        

        <View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
          <Text style={styles.Topic}>
            Proctor No:
          </Text>
          <Dropdown
            style={styles.dropdown}
            data={pincodes}
            labelField="label"
            valueField="value"
            placeholder="Select Proctor No"
            placeholderStyle={styles.placeholder}
            selectedTextStyle={styles.selectedText}
            itemTextStyle={styles.itemText}
            value={selectedPin}
            onChange={handleProctorSelect}
          />

          <Text style={styles.Topic}>
            Max. Dry density (PCF):
          </Text>
          <TextInput 
            style={styles.field1} 
            value={maxDensity} 
            onChangeText={setMaxDensity} 
            placeholder="" 
            placeholderTextColor={'#BDBDBD'} 
          />

          <Text style={styles.Topic}>
            Opt. Moisture(%):
          </Text>
          <TextInput 
            style={styles.field1} 
            value={optMoisture} 
            onChangeText={setOptMoisture} 
            placeholder="" 
            placeholderTextColor={'#BDBDBD'} 
          />
        </View>
                <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <Text style={styles.Topic}>
                General Location:
            </Text>
            <TextInput style={styles.field1} placeholder='' placeholderTextColor={'#BDBDBD'}/>
            <Text style={styles.Topic}>
                Material Description:
            </Text>
            <TextInput style={styles.field1} placeholder='' placeholderTextColor={'#BDBDBD'}/>
        </View>
       <View
  style={{
    marginTop: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 10,
    width: wp('90%'),
    // ✅ dynamic height
    maxHeight: hp('36%'),
  }}
>
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
      justifyContent: 'space-between',
    }}
  >
    <Text style={styles.Topic}>Test Result:</Text>
    <AddButton
      title="Add"
      icon={<AntDesign name="plus" size={hp('1.2%')} color="white" />}
      onPress={() => setModalVisible1(true)}
    />
  </View>

  {testResults.length === 0 ? (
    // If no data → don’t render FlatList at all
    <Text style={{ color: 'gray', fontSize: hp('1.5%'), textAlign: 'center', marginVertical: 10 }}>
      No test results yet
    </Text>
  ) : (
    <FlatList
      data={testResults}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item, index }) => (
        <TestReport
          index={index}
          Test={item.Test}
          Location={item.Location}
          Elev={item.Elev}
          Moist={item.Moist}
          Dens={item.Dens}
          Compact={item.Compact}
          Required={item.Required}
          Status={item.Status}
        />
      )}
      nestedScrollEnabled={true}
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  )}
</View>

      <View style={{ borderRadius:20, padding:20}}>
        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
            <Text style={styles.Topic1}>
                Respectfully Submitted:
            </Text>
             <Text style={styles.Topic2}>
                Deatrick Engineering Associates
            </Text>
        </View>
        <View style={{flexDirection:'row', justifyContent:'space-between', width:wp('57%')}}>
            <View style={{flexDirection:'row', justifyContent:'space-between',alignItems:'center'}}>
            <Feather name="phone" size={hp('1.25%')} color="black" style={{marginRight: 5}} />
            <Text style={styles.Topic1}>
                Contact number:
            </Text>
            </View>
             <Text style={styles.Topic2}>
                (555) 873-4567
            </Text>
        </View>
        <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom: 20, width:wp('65%')}}>
             <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
            <Fontisto name="email" size={hp('1.25%')} color="black" style={{marginRight: 5}} />
            <Text style={styles.Topic1}>
                E-mail:
            </Text>
            </View>
             <Text style={styles.Topic2}>
                john657@gmail.com
            </Text>
        </View>
        <View style={{flexDirection:'row', justifyContent:'center', marginBottom: 20}}>
            {/* <CustomButton name={'Save'} onPress={() => navigation.navigate('UserTasks')} /> */}
             {/* <CustomButton name={'Submit '} onPress={() => navigation.navigate('UserTasks')} /> */}
              <CustomButton name={'Submit '} onPress={() => navigation.navigate('UserDrawerNavigation', {
  screen: 'UserBottomTabNavigation',
  params: { screen: 'UserTasks' },
})} />
            </View>
      </View>
    </ScrollView>
     <Modal
        animationType="fade"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {
            setModalVisible(!isModalVisible);
        }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.5)', }}>
           <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, paddingHorizontal:20, paddingVertical:10}}>
            <View style={{borderRadius:20, backgroundColor:'#F2F2F2', paddingHorizontal:20, paddingTop:10}}>
            <InputbgWhite title={'Name'} placeholder={'John'}/>
            <InputbgWhite title={'Opt.Moisture(%)'} placeholder={'11.5'}/>
            <InputbgWhite title={'Max Dry density(PCF)'} placeholder={'11.5'}/>
            <InputbgWhite title={'Material Description'} placeholder={'good'}/>
            </View>
            <View style={{marginTop:20, flexDirection:'row', justifyContent:'space-between'}}>
                 <TouchableOpacity style={{backgroundColor:'#32546E', paddingHorizontal:20, padding:10, borderRadius:10, alignItems:'center', justifyContent:'center'}}
                 onPress={() => setModalVisible(false)}>
                <Text style={{color:'white', fontSize:hp('2.5%'), fontWeight:'600', fontFamily:'Manrope'}}>
                   Save
                </Text>
            </TouchableOpacity>
            {/* <CustomButton name={'Submit For Approval'} onPress={() => setModalVisible(false)}/> */}
            <TouchableOpacity style={{backgroundColor:'#32546E', paddingHorizontal:10, borderRadius:10, alignItems:'center', justifyContent:'center'}} 
            onPress={() => {setModalVisible(false); navigation.navigate('UserTasks')}}>
                <Text style={{color:'white', fontSize:hp('2.5%'), fontWeight:'600', fontFamily:'Manrope'}}>
                    Submit For Approval
                </Text>
            </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>   
     <Modal
            animationType="fade"
            transparent={true}
            visible={isModalVisible1}
            onRequestClose={() => {
                setModalVisible1(!isModalVisible1);
            }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.5)', }}>
               <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, paddingHorizontal:20, paddingVertical:10}}>
                <View style={{borderRadius:20, backgroundColor:'#F2F2F2', paddingHorizontal:20, paddingTop:10}}>
                {/* <InputbgWhite title={'Test'} placeholder={'01'}/> */}
                <InputbgWhite title={'Location'} placeholder={'Retention Pond Area'} value={location} onChangeText={setLocation}/>
                <InputbgWhite title={'Moist(%)'} placeholder={'11.5'} value={Moisture} onChangeText={setMoisture}/>
                <InputbgWhite title={'Dry dens(PCF)'} placeholder={'11.5'} value={Density} onChangeText={setDensity}/>
                <InputbgWhite title={'Elev'} placeholder={'1.15'} value={elev} onChangeText={setElev}/>
                </View>
                <View style={{width:'50%', alignSelf:'center', marginTop:20}}>
                    <CustomButton name={'Save'} onPress={() => {handleSaveTest(); }}/>
                {/* <Button title={'Save'} onPress={() => setModalVisible(false)}/> */}
                    </View>
                </View>
            </View>
        </Modal>    
    </View>
  )
}

export default UserReport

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
        fontSize: hp('2%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
        Topic2:{
            fontSize: hp('1.5%'),
            // fontSize:12,
            fontWeight: '400',
            color: 'black',
            fontFamily: 'Manrope',
        },
          Topic1:{
            fontSize: hp('1.5%'),
            // fontSize:12,
            fontWeight: '500',
            color: 'black',
            fontFamily: 'Manrope',
        },
    field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        padding:15,
        marginTop:10,
        marginBottom:10,
    },
     field1:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        padding:10,
        marginTop:10,
        marginBottom:10,
        color:'black'
    },
    dropdown: {
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: wp('4%'),
    height: hp('5.5%'),
    marginVertical:10
  },
  placeholder: {
    color: '#BDBDBD',
    fontSize: hp('1.5%'),
    paddingLeft: 7,
  },
  selectedText: {
    color: 'black',
    fontSize: hp('1.5%'),
    paddingLeft: 7,
  },
  itemText: {
    color: 'black',
    fontSize: hp('1.5%'),
    paddingLeft: 7,
  },
})