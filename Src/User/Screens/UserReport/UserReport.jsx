import { ScrollView, StyleSheet, Text, View, Modal, FlatList } from 'react-native'
import React, { useState } from 'react'
import HeaderwTitle from '../../../Components/HeaderwTitle'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AddButton from '../../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TestReport from '../../../Components/TestReport';
import InputbgWhite from '../../../Components/InputbgWhite'
import CustomButton from '../../../Components/CustomButton'
const data = [
    { id: 1,
        Test: 'Test',
        Location: 'Location',
        Elev: 'Elev', 
        Moist:`Moist \n (%)`,
        Dens: `Dry Dens \n (PCF)`,
        Compact: `Compact \n (%)`,
        Required: `Required \n (%)`,
        Status: 'Status' },
    { id: 2,
        Test: '1',
        Location: 'RetentionPondArea',
        Elev: '', 
        Moist:'11.5',
        Dens: '115.0',
        Compact: '0.0',
        Required: '95.4',
        Status: 'Fail' },
          { id: 3,
            Test: '2',
        Location: 'RetentionPondArea',
        Elev: 'Elev', 
        Moist:'11.5',
        Dens: '115.0',
        Compact: '0.0',
        Required: '95.4',
        Status: 'Pass' },
    
]
const UserReport = () => {
    const [isModalVisible, setModalVisible] = useState(false);
  return (
    <View style={{flex:1}}>
    <ScrollView style={{flex:1, padding:20}} nestedScrollEnabled={true}>
        <HeaderwTitle title="Report" />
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
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Contractor:</Text>
                </View>
                <View>
                <Text style={styles.text}>Horizon contruction company</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Project No:</Text>
                </View>
                <View>
                <Text style={styles.text}>LPX_202503</Text>
                </View>
            </View>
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
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Max.Dry Density:</Text>
                </View>
                <View>
                <Text style={styles.text}>120.5</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('25%')}}>
                <Text style={styles.heading}>Opt. Moisture(%):</Text>
                </View>
                <View>
                <Text style={styles.text}>12.3</Text>
                </View>
            </View>
            </View>
        </View>
        <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <Text style={styles.Topic}>
                Material Description:
            </Text>
            <View style={styles.field}>
                <Text style={styles.heading}>Moodboarding And Inspiration Gathering</Text>
            </View>
        </View>
        <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <Text style={styles.Topic}>
                General Location:
            </Text>
            <View style={styles.field}>
                <Text style={styles.heading}>Retention Pond Area</Text>
            </View>
        </View>
        <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20, marginBottom:40}}>
           <ScrollView
      style={{ height: hp('29%') }}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
    >
        <View >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, justifyContent:'space-between' }}>
        <Text style={styles.Topic}>
          Test Result:
        </Text>
        <AddButton
          title="AddMore"
          icon={<AntDesign name="plus" size={hp('1.2%')} color="white" />}
          onPress={() => {
            setModalVisible(true);
            // your logic here
          }}
        />
      </View>

      <View style={{  }}>
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <TestReport
              id={item.id}
              data={item}
              Test={item.Test}
              Location={item.Location}
              Elev={item.Elev}
              Moist={item.Moist}
              Dens={item.Dens}
              Compact={item.Compact}
              Required={item.Required}
              Status={item.Status}
            //   onPress={() => {
            //     setModalVisible(true);
            //   }}
               />
          )}
          keyExtractor={(item) => item.id}
        //   horizontal
          showsHorizontalScrollIndicator={false}

        />
      </View>
      </View>
    </ScrollView>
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
                <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:5}}>
                    <Text style={{color:'black', fontSize:hp('2%'), fontWeight:'600', fontFamily:'Manrope'}}>
                        Test Result
                    </Text>

                    <AddButton title={'AddMore'} icon={<AntDesign name="plus" size={hp('1.2%')} color="white" />} onPress={() => {}}/>
                </View>
            <View style={{borderRadius:20, backgroundColor:'#F2F2F2', paddingHorizontal:20, paddingTop:10}}>
            <InputbgWhite title={'Test'} placeholder={'01'}/>
            <InputbgWhite title={'Location'} placeholder={'Retention Pond Area'}/>
            <InputbgWhite title={'Moist(%)'} placeholder={'11.5'}/>
            <InputbgWhite title={'Dry dens(PCF)'} placeholder={'11.5'}/>
            <InputbgWhite title={'Compact(%)'} placeholder={'0.0'}/>
            <InputbgWhite title={'Required(%)'} placeholder={'95.4'}/>
            <InputbgWhite title={'Status'} placeholder={'Fail'}/>
            </View>
            <View style={{width:'50%', alignSelf:'center', marginTop:20}}>
                <CustomButton name={'Save'} onPress={() => setModalVisible(false)}/>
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
    field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        padding:20,
        marginTop:10,
        marginBottom:10,
    }
})