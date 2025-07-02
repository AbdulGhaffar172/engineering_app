import { ScrollView, StyleSheet, Text, View, StatusBar, Modal } from 'react-native'
import React, { useState } from 'react'
import InvoiceInput from '../../../Components/InvoiceInput'
import HeaderwTitle from '../../../Components/HeaderwTitle'
import Button from '../../../Components/Button'
import InputbgWhite from '../../../Components/InputbgWhite'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AddButton from '../../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
import CustomButton from '../../../Components/CustomButton'
const UserFieldDensityReportForm = ({navigation}) => {
    const [isModalVisible, setModalVisible] = useState(false);
  return (
    <View style={{flex:1}}>
        {/* <StatusBar backgroundColor={'#F2F2F2'} barStyle={'dark-content'}/> */}
    <View style={{flex:1, paddingHorizontal:20, paddingTop:20}}>
        <ScrollView style={{flexGrow:1 }} showsVerticalScrollIndicator={false}>
            <HeaderwTitle title={'Field Density Report Form'}/>
            <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <InvoiceInput title={'Superintendent'} placeholder={'J. Daniels'}/>
            <InvoiceInput title={'Permit Agency'} placeholder={'Orange County Development Service'}/>
            <InvoiceInput title={'Permit No'} placeholder={'OC_4578932'}/>
            <InvoiceInput title={'Technician'} placeholder={'Mr. Cartor'}/>
            <InvoiceInput title={'Proptor No'} placeholder={'PCT_4578932'}/>
            <View style={{flexDirection:'row', justifyContent:'space-between'}}>

            </View>
            </View>
            <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
                <InvoiceInput title={'Material Description'} placeholder={'Mood Boarding & Inspiration Gathering'}/>
            </View>
            <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
                <InvoiceInput title={'General Location'} placeholder={'2250 Westlake Blvd, Austin, TX 78758'}/>
            </View>
           
            <View style={{ alignSelf:'center', marginTop:20, marginBottom:10}}>
                <CustomButton name={'Next'} onPress={() => navigation.navigate('UserReport') }/>
            {/* <Button title={'Save'} onPress={() => setModalVisible(false)}/> */}
                </View>
        </ScrollView>
    </View>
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

                    <AddButton title={'AddMore'} icon={<AntDesign name="plus" size={hp('2%')} color="white" />} onPress={() => {}}/>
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

export default UserFieldDensityReportForm

const styles = StyleSheet.create({})