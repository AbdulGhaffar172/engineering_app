import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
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
        colors: ['#B8A1F5',  '#AE94F4'],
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
        colors: ['#ACD6FD','#ACD6FD'],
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
        colors: ['#FA8B9F','#FA8B9F'],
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
        colors: ['#B69EF5',  '#B69EF5'],
        image: require('../../Asesst/LBR.png'),
        title: 'Soil Field Test   ',
        hours: '05:20',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#F8F3FF',
      },
      {
        id: '6',
        colors: ['#B8A1F5',  '#AE94F4'],
        image: require('../../Asesst/cpu.png'),
        title: 'Lab LBR',
        hours: ' 10:00',
        starttimetitle: ' 09:00 AM',
        endtimetitle: ' 09:30 AM',
        datetitle: ' 05/02/2025',
        containerColor: '#F8F3FF',
      }
  ];


const TaskTimeSheet = () => {
    
    const [time, setTime]=useState('')

  const local_data=[
    {id:1, lable: 'This Week'},
    {id:2, lable:'This Month' },
    {id:3, lable:'This Year' }
  ];
        return (
            <View style={{flex:1, padding:20, alignItems:'center'}}>
                <View style={{
                  // width:'100%',
                  width:wp('90%')
                  }}>
                 <HeaderwTitle  title={'Time Sheet'}/>
                 </View>
            <View style={styles.maincontainer}>
                
            
                          <Text style={styles.text}>Working Hours</Text> 
                          <View style={styles.container}>
                      
                          <View style={{
                            // width:'100%',
                            width:wp('70%')
                            }}>
                            <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-between',marginBottom:10,
                              // width:'106%',
                              width:wp('74%')
                              }}>
                            
            <Text style={styles.nametext} >
            Smart Build Pvt. Ltd.
            </Text>
            <View >
            <Dropdown
        style={styles.dropdown}
        showsVerticalScrollIndicator={false}
        selectedTextStyle={styles.selectedTextStyle}
        placeholderStyle={styles.placeholderStyle}
        containerStyle={styles.containerStyle}
        itemContainerStyle={styles.itemContainerStyle}
        itemTextStyle={styles.itemTextStyle}
        renderRightIcon={() => <MaterialIcons name="arrow-drop-down" size={20} color="white"  style={styles.iconStyle}/>}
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
            </View>
            
                  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',}}>
                  <Text style={styles.timetext}>Total Hours               
                    </Text>
                    <Text style={styles.timetext}>31:45</Text>
                    </View>
                 <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-between',marginTop:20}}>
            
            <Text style={styles.datetext}>
            Approved Leave: 10:00 hrs
                  </Text>
                  <View style={{backgroundColor:'#FA8B9F', width:'27%', borderRadius:10, alignItems:'center', justifyContent:'center'}}>
                                              <Text style={styles.datetext}>
                                                  PTO: 5 Years
                                              </Text>
                                          </View>
                  </View>
                  
            
        </View>
         </View>
            <Text style={styles.text}>All Tasks</Text> 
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
                  />
                  
                 
                  </View>
              </View>
              
              
        )
      }
      
      export default TaskTimeSheet
      
      const styles = StyleSheet.create({
        maincontainer: {
            // width: '100%',
            width:wp('90%'),
            // height:690,
            height:hp('85.5%'),
            backgroundColor: 'white',
            borderRadius: 20,
            marginTop: 10,
            marginBottom: 15,
            padding: 20,
            elevation: 1,
        },
        text: {
            fontWeight: '500',
            // fontSize: 16,
            fontSize: hp('1.98%'),
            // marginTop: 10,
            marginBottom:   20,
            color: 'black',
            fontFamily: 'Manrope',
          },
          row1:{
            flexDirection:'row',
            justifyContent:'space-between'
          },
          container: {
              // width: '100%',
              width: wp('80%'),
              // height: 134,
              height: hp('16.5%'),
              backgroundColor: '#FFF5E7',
              borderRadius: 20,
              // marginTop: 5,
              marginBottom: 10,
              padding: 20,
              elevation: 1,
              flexDirection:'row',
              justifyContent:'space-between',
              // alignItems:'center'
      
            },
            
           
            datetext:{
              // fontSize: 10,
              fontSize: hp('1.25%'),
              fontWeight: '500',
              color: 'black',
              fontFamily: 'Manrope',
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
        
        color: 'white',
        paddingLeft: 5,
        paddingVertical: 2 ,
        fontFamily: 'Manrope',
    },
    containerStyle: {
        // width: '23%',
        width: wp('22.5%'),
        // height: 60,
        height: hp('7.5%'),
        marginLeft: 15,
        
    },
    selectedTextStyle: {
        // fontSize: 12,
        fontSize: hp('1.5%'),
        fontWeight: '500',
        backgroundColor: '#7CAABB',
        borderRadius: 5,
        // height: 22,
        height: hp('2.55%'),
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        paddingLeft: 3,
        paddingTop: 3,
        fontFamily: 'Manrope',
    },
    iconStyle: {
        position: 'absolute',
        right: 0,
    },
    iconSelectedStyle: {
        // width: 40,
        width: wp('8%'),
        // height: 40,
        height: hp('8%'),
        // position: 'absolute',
    },
    nametext: {
        // fontSize: 12,
        fontSize: hp('1.7%'),
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
    timetext: {
        fontWeight: '600',
        // fontSize: 24,
        fontSize: hp('3%'),
        color: 'black',
        fontFamily: 'Manrope',
    },
  itemTextStyle:{
  color:'white',
  // fontSize:12,
  fontSize: hp('1.5%'),
  fontWeight: '500',
  // height:20,
  height:hp('2.5%'),
  backgroundColor:'#7CAABB',
  // width:90,
  width:wp('23%'),
  position:'absolute',
  right:-12,
  textAlign:'center',
  fontFamily: 'Manrope',
 },
 itemContainerStyle:{
  // backgroundColor:'#7CAABB',
  // width:120,
  width:wp('30%'),
  height:20,
  height:hp('2.5%'),
  alignItems:'center',
  justifyContent:'center',
  // borderRadius:5
 }   
      })