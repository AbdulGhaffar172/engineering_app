import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'

import AntDesign from 'react-native-vector-icons/AntDesign';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import ExpensesComponent from '../../../Components/ExpensesComponent';
import Plus from '../../../Components/Plus';

const UserExpenses = ({navigation}) => {
    const [time, setTime] = useState('All');
   const local_data = [
  { id: 1, label: 'All', value: 'All' },
  { id: 2, label: 'Approved', value: 'Approved' },
  { id: 3, label: 'Pending', value: 'Pending' },
];

  const Expense = [
    {   
        id: '1',
      title: 'Density Project',
       date: '16/05/2025', 
       company: 'Smart Build Pvt. Ltd.', 
       status: 'Approved', 
       containerColor:'#FFF5E7',
        badgeColor:['#8EC7FC', '#8EC7FC'] 
  },
  {
    id: '2',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '3',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '4',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '5',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Approved', 
     containerColor:'#FFF5E7',
      badgeColor:['#8EC7FC', '#8EC7FC']
  },
  {
    id: '6',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Approved', 
     containerColor:'#FFF5E7',
      badgeColor:['#8EC7FC', '#8EC7FC']
  },
  {
    id: '7',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '8',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  }
]
const filteredExpenses = time === 'All'
  ? Expense
  : Expense.filter(item => item.status === time);

  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle  title="Expenses" />
       <View style={styles.searchcontainer}>
            <TextInput  placeholder='Search' placeholderTextColor={'#00000080'} style={styles.searchfield}/>
            <TouchableOpacity style={styles.searchicon}>
            <AntDesign name="search1" size={20} color="black" />
            </TouchableOpacity>
            </View>
            <View style={{backgroundColor:'white', borderRadius:20, marginTop:20, height:hp('65%')}}>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingHorizontal:20, paddingTop:20}}>
                    <Text style={{fontSize:hp('2.5%'), fontWeight:'500', fontFamily: 'Manrope',  color:'black'}}>Expenses</Text>
                      <Dropdown
                                style={styles.dropdown}
                                showsVerticalScrollIndicator={false}
                              
                                selectedTextStyle={styles.selectedTextStyle}
                                placeholderStyle={styles.placeholderStyle}
                                containerStyle={styles.containerStyle}
                                itemContainerStyle={styles.itemContainerStyle}
                                itemTextStyle={styles.itemTextStyle}
                                renderRightIcon={() => <MaterialIcons name="arrow-drop-down" size={20} color="white" style={styles.iconStyle} />}
                                iconStyle={styles.iconStyle}
                                // maxHeight={100}
                                           maxHeight={hp('20%')}
                    
                                value={time}
                                data={local_data}
                                valueField="value"
                                labelField="label"
                                placeholder="All"
                                onChange={(e) => setTime(e.value)}
                              />
                </View>
                <View style={{marginTop:10, paddingHorizontal:20, height: hp('55%')}}>
               <FlatList
                data={filteredExpenses}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ExpensesComponent
                    title={item.title}
                    date={item.date}
                    company={item.company}
                    status={item.status}
                    containerColor={item.containerColor}
                    badgeColor={item.badgeColor}
                   onPress={() => navigation.navigate('ExpenseDetails', {
  status: item.date,
})}
                  />
                )}
              />
            </View>
            </View>
            
                <View style={{position:'absolute', bottom:20, right:20 }}>
                    <Plus onPress={() => navigation.navigate('UserCreateExpense')}/>
                </View>
    </View>
  )
}

export default UserExpenses

const styles = StyleSheet.create({
    searchcontainer: {
        width: '100%',
        height: hp('6.5%'),
        backgroundColor: '#F3F3F3',
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        // paddingHorizontal: 15,
        justifyContent:'space-between',
        marginTop:15
      },
      searchicon: {
        position: 'absolute',
        right: 1,
        backgroundColor: 'white',
        borderRadius: 20,
        // height: 40,
        height: hp('5%'),
        // width: 40,
        width: wp('10.2%'),
        justifyContent: 'center',
        alignItems: 'center',
      },
      searchfield: {
        // width: '100%',
        width: wp('75%'),
        // height: 40,
        height: hp('5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        paddingHorizontal: 15,
        // marginBottom: 15,
        // fontSize: 14,
        fontSize: hp('1.75%'),
        fontWeight: '400',
        fontFamily: 'Manrope',
        color: 'black',
      },
       dropdown: {
  // paddingHorizontal:27,
    // paddingLeft:10,
  // marginVertical:10,
  
    // height:20,
    height:hp('2.5%'),
    width: wp('18.5%'),
    // width: 60,
    alignItems:'center',
    justifyContent:'center'
    // bordeBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  placeholderStyle: {
    fontSize:hp('1.25%'),
    // fontSize: 10,
    fontWeight:'400',
    backgroundColor:'#7CAABB',
    borderRadius: 5,
    // height:20,
    height:hp('2.5%'),
    alignItems: 'center',
    justifyContent: 'center',
  
    // width:200,
    color:'white',
//  textAlign:'center',
// paddingLeft:3,
paddingLeft: wp('2.2%'),
//  paddingTop:3,
 paddingTop: hp('0.5%'),
  },
  containerStyle: {
    width:wp('18.2%'),
    // height:61,
    height: hp('7.5%'),
    // marginLeft:50,
    // marginTop:25,
    backgroundColor:'#7CAABB'
  },
  selectedTextStyle: {
    fontSize:hp('1.25%'),
    // fontSize: 10,
    fontWeight:'400',
    // marginLeft: 8,
    backgroundColor:'#7CAABB',
      borderRadius: 5,
    // height:20,
    height:hp('2.5%'),
    // width:200,
    fontFamily: 'Manrope',
    // width:50,
    alignItems: 'center',
    justifyContent: 'center',
    color:'white',

    // paddingLeft:3,
    paddingLeft: wp('2.2%'),
//  paddingTop:3,
 paddingTop: hp('0.5%'),

    

  },  
    iconStyle: {
    position:'absolute',
    right: 0,
  },
  iconSelectedStyle: {
    // width: 40,
 width: wp('10%'),
    // height: 40,
    height: hp('5%'),
    position:'absolute',
  // left: 10,
  },
  inputSearchStyle: {

    // height: 40,
    height: hp('5%'),
    fontSize: hp('1.25%'),
  },
   itemTextStyle:{
  color:'white',
  // fontSize:12,
  fontSize: hp('1.5%'),
  fontWeight: '500',
  // height:20,
  height: hp('2.5%'),
  backgroundColor:'#7CAABB',
  // width:80,
  width: wp('20%'),
  position:'absolute',
  right:20,
  textAlign:'center',
  fontFamily: 'Manrope',
 },
 itemContainerStyle:{
  // backgroundColor:'#7CAABB',
  // width:150,
  width: wp('38%'),
  // height:20,
  height: hp('2.5%'),
  alignItems:'center',
  justifyContent:'center',
  // borderRadius:5
 }
})