import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import React, { useState } from 'react';
// import HeaderwTitle from '../../../Components/HeaderTitle'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import TimeSheetList from '../../Components/TimeSheetList';
import HeaderwTitle from '../../Components/HeaderwTitle';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const allTasks = [
    {
        id: '1',
        colors: ['#B8A1F5', '#AE94F4'],
        image: require('../../Asesst/cpu.png'),
        title: 'Lab LBR',
        hours: ' 10:00',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#F8F3FF',
    },
    {
        id: '2',
        colors: ['#FFE5C1', '#FFE5C1'],
        image: require('../../Asesst/yield.png'),
        title: 'Inspection Welded',
        hours: '05:20',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#FFF5E7',
    },
    {
        id: '3',
        colors: ['#ACD6FD', '#ACD6FD'],
        image: require('../../Asesst/weld.png'),
        title: 'Soil Density Verification ',
        hours: '05:20',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#F1F8FF',
    },

    {
        id: '4',
        colors: ['#FA8B9F', '#FA8B9F'],
        image: require('../../Asesst/covers.png'),
        title: 'Soil Compaction Check ',
        hours: '05:20',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#FFF3FC',
    },
    {
        id: '5',
        colors: ['#B69EF5', '#B69EF5'],
        image: require('../../Asesst/LBR.png'),
        title: 'Soil Field Test   ',
        hours: '05:20',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#F8F3FF',
    },
];


const ResourceTimeSheet = () => {

    const [time, setTime] = useState('');

    const local_data = [
        { id: 1, lable: 'This Week' },
        { id: 2, lable: 'This Month' },
        { id: 3, lable: 'This Year' }
    ];
    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={styles.maincontainer}>

                <View style={styles.container}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                        <View style={{paddingLeft:15}}>
                            <Text style={styles.title}>
                                Smart Build Pvt. Ltd.
                            </Text>
                        </View>
                        <Dropdown
                            style={styles.dropdown}
                            selectedTextStyle={styles.selectedTextStyle}
                            placeholderStyle={styles.placeholderStyle}
                            containerStyle={styles.containerStyle}
                            showsVerticalScrollIndicator={false}
                            itemContainerStyle={styles.itemContainerStyle}
                            itemTextStyle={styles.itemTextStyle}
                            renderRightIcon={() => <MaterialIcons name="arrow-drop-down" size={20} color="white" style={styles.iconStyle} />}
                            iconStyle={styles.iconStyle}
                            // maxHeight={200}
                            maxHeight={hp('20%')}
                            value={time}
                            data={local_data}
                            valueField="value"
                            labelField="lable"
                            placeholder="This Week"
                            onChange={e => {
                                setTime(e.value);
                            }}
                        />
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
                     //  width: '90%',
                                            //  width: wp('72%'),

                         paddingHorizontal: 15 }}>
                        <Text style={styles.timetext}>Total Hours
                        </Text>
                        <Text style={styles.timetext}>31:45</Text>
                    </View>
                    <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:15, marginTop:20}}>
                        <Text style={styles.approvedtime}>
                            Approved Leave: 10:00 Hours
                        </Text>
                        <View style={{backgroundColor:'#FA8B9F', width:'27%', borderRadius:10, alignItems:'center', justifyContent:'center'}}>
                            <Text style={styles.approvedtime}>
                                PTO: 5 Years
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{
                    //  height:'72%' ,
                     height:hp('44%')
                      }}>
                    <FlatList
                        data={allTasks}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <TimeSheetList
                                colors={item.colors}
                                image={item.image}
                                title={item.title}
                                hours={item.hours}
                                starttimetitle={item.starttimetitle}
                                endtimetitle={item.endtimetitle}
                                datetitle={item.datetitle}
                                containerColor={item.containerColor}
                            />
                        )}
                        style={{}} // Ensure FlatList takes up available space in ScrollView
                        contentContainerStyle={{ }}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    maincontainer: {
        // width: '100%',
        width: wp('90%'),
        flex: 1, // Changed from fixed height to flex: 1
        backgroundColor: 'white',
        borderRadius: 20,
        marginBottom: 1,
        padding: 20,
        elevation: 1,
    },
    text: {
        fontWeight: '500',
        // fontSize: 16,
        fontSize: hp('1.98%'),
        marginBottom: 20,
        color: 'black',
    },
    row1: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    container: {
        // width: '100%',
        width: wp('80%'),
        // height: 134,
        height: hp('16.5%'),
        backgroundColor: '#F8F3FF',
        borderRadius: 20,
        marginBottom: 10,
        paddingVertical: 15,
        elevation: 1,
    },
    datetext: {
        // fontSize: 10,
        fontSize: hp('1.25%'),
        fontWeight: '500',
        color: 'black',
    },
    dropdown: {
        paddingHorizontal: 15,
        alignItems: 'center',
        justifyContent: 'center',
        // width: 120,
        width: wp('30%'),
    },
    placeholderStyle: {
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '500',
        backgroundColor: '#7CAABB',
        borderRadius: 5,
        // height: 22,
height: hp('2.7%'),
        color: 'white',
        paddingLeft: 5,
        paddingTop: 3
    },
    containerStyle: {
        // width: '23%',
        width: wp('23%'),
        // height: 60,
        marginLeft: 15,
        
    },
    selectedTextStyle: {
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '500',
        backgroundColor: '#7CAABB',
        borderRadius: 5,
        // height: 22,
        height: hp('2.7%'),
        // textAlign: 'center',    
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        paddingLeft: 3,
        paddingTop: 1.5
    },
    iconStyle: {
        position: 'absolute',
        right: 0,
    },
    iconSelectedStyle: {
        // width: 40,
        width: wp('5%'),
        // height: 40,
        height: hp('5%'),
        // position: 'absolute',
    },
    nametext: {
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '500',
        color: 'black',
    },
    timetext: {
        fontWeight: '600',
        // fontSize: 24,
        fontSize: hp('3%'),
        color: 'black',
    },
  itemTextStyle:{
  color:'white',
//   fontSize:12,
  fontSize:hp('1.5%'),
  fontWeight: '500',
//   height:20,
  height:hp('2.5%'),
  backgroundColor:'#7CAABB',
//   width:90,
  width:wp('25%'),
  position:'absolute',
  right:-12,
  textAlign:'center'
 },
 itemContainerStyle:{
  // backgroundColor:'#7CAABB',
//   width:120,
  width:wp('33%'),
//   height:20,
  height:hp('2.5%'),
  alignItems:'center',
  justifyContent:'center',
  // borderRadius:5
 },
 title:{
  // fontSize:12,
  fontSize:hp('1.7%'),
  fontWeight:'500',
  color:'black',
  // marginLeft: 5,
  fontFamily: 'Manrope',
 },
 approvedtime:{
  // fontSize:12,
  fontSize:hp('1.3%'),
  fontWeight:'500',
  color:'black',
  // marginLeft: 5,
  fontFamily: 'Manrope',
 },
});

export default ResourceTimeSheet;
