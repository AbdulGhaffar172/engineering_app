import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { Swipeable } from 'react-native-gesture-handler'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';   
import AntDesign from 'react-native-vector-icons/AntDesign';
import Location from './Location';
const TestReport = ({Test, Location, Elev, Moist, Dens, Compact, Required, Status}) => {
     const renderLefttActions = () => {
            return (
              <View style={styles.actionsContainer}>  
                <TouchableOpacity style={styles.deleteButton} onPress={{}}>
                  <AntDesign name="delete" size={10} color="#FF5D5D" />
                  <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.editButton} onPress={{}}>
                  <AntDesign name="edit" size={10} color="white" />
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
              </View>
            );
          };
          
  return (
    <Swipeable
    renderLeftActions={renderLefttActions}
    leftThreshold={0}
    overshootLeft={true}
    >
        <View style={{flexDirection:'row'}}>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), width:wp('15%'), alignItems:'center' }}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    {Test}
                </Text>  
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('53%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    {Location}
                </Text>  
            </View>
             <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('15%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    {Elev}
                </Text>  
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('18%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',textAlign:'center'}}>
                    {Moist}
                </Text> 
                {/* <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    (%)
                </Text>  */}
                
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('22%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500', textAlign:'center'}}>
                    {Dens}
                </Text> 
                {/* <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    (PCF)
                </Text>  */}
                
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('21.5%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',textAlign:'center'}}>
                    {Compact}
                </Text> 
                {/* <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    (%)
                </Text>  */}
                
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('21.5%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500', textAlign:'center'}}>
                    {Required}
                </Text> 
                {/* <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    (%)
                </Text>  */}
                
            </View>
            <View style={{borderWidth:1, borderColor:'black',  backgroundColor:'#F2F2F2', padding:10, height:hp('7.5%'), borderLeftWidth:0, width:wp('18%'), alignItems:'center'}}>
                <Text style={{color:'black', fontSize:hp('1.7%'), fontWeight:'500',}}>
                    {Status}
                </Text> 
               
                
            </View>
        </View>
    </Swipeable>
  )
}

export default TestReport

const styles = StyleSheet.create({
    actionsContainer: {
    marginTop: 5,
    justifyContent:'space-between' ,// 👈 ensure buttons are side by side
    // alignItems: 'center',
    paddingLeft: 10,    
    // height: 45,
    height: hp('5.6%'),
    // width: 75,
    width: wp('19%'),
  },
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#FFBFBF',
    justifyContent: 'center',
    alignItems: 'center',
    // width: 55,
    width: wp('14.4%'),
    // height: 20,
    height: hp('2.5%'),
    borderRadius: 5,
    // marginRight: 5,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#7CAABB',
    justifyContent: 'center',
    alignItems: 'center',
    // width: 55,
    width: wp('14.4%'),
    // height: 20,
    height: hp('2.5%'),
   borderRadius: 5
  },
  actionText: {
    color: '#FF5D5D',
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
  editText: {
    color: 'white',
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
})