import { ScrollView, StyleSheet, Text, View, Modal, FlatList, TouchableOpacity } from 'react-native'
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

const UserProctorTestReport = ({navigation}) => {
    const [sampled, setSampled] = useState('');
const [sampleLocation, setSampleLocation] = useState('');
const [materialAppearance, setMaterialAppearance] = useState('');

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
  <Text style={styles.Topic}>
    Sampled:
  </Text>
  <View style={styles.field}>
    <TextInput
      style={styles.text1}
      placeholder="12/05/2025"
      placeholderTextColor={'#0000004D'}
      value={sampled}
      onChangeText={setSampled}
    />
  </View>

  <Text style={styles.Topic}>
    Sample Location:
  </Text>
  <View style={styles.field}>
    <TextInput
      style={styles.text1}
      placeholder="1012 Hazzard "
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
      placeholder="Moodboarding and Inspiration Gathering"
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
        color: '#0000004D',
        fontFamily: 'Manrope',
    },
      field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        paddingHorizontal:15,
        paddingVertical:3,
        marginTop:10,
        marginBottom:10,
    }
})