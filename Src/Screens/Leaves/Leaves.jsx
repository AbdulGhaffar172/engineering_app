import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState} from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HeaderwTitle from '../../Components/HeaderwTitle';
import ExpensesComponent from '../../Components/ExpensesComponent';
import Plus from '../../Components/Plus';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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
     status: 'Rejected', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA3155', '#ED3F5E']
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
const Leaves = ({navigation}) => {
       const [time, setTime] = useState('All');
       const local_data = [
  { id: 1, label: 'All', value: 'All' },
  { id: 2, label: 'Approved', value: 'Approved' },
  { id: 3, label: 'Pending', value: 'Pending' },
];

const filteredExpenses = time === 'All'
  ? Expense
  : Expense.filter(item => item.status === time);


  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle  title="Leaves" />
      <View style={{marginTop:20, padding:20, height: hp('55%'), backgroundColor:'white', borderRadius:10}}>
        <View style={{marginBottom:10, alignSelf:'flex-end'}}>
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
                    onPress={()=> navigation.navigate('LeavesDetails', {
                        status: item.status
                    })}
                  />
                )}
              />
            </View>
            {/* <View style={{position:'absolute', right:20, bottom:20}}>
                <Plus onPress={() => navigation.navigate('AddLeaves')}/>
            </View> */}
    </View>
  )
}

export default Leaves

const styles = StyleSheet.create({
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
    marginTop:27,
    marginLeft:1,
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