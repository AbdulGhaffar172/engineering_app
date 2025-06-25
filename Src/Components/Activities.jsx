import { StyleSheet, Text, View , Image} from 'react-native'
import React from 'react'
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Activities = ({title, time, date, image}) => {
  return (
       <View style={styles.activitiescontainer}>
               
       <View style={{ flexDirection: 'row', alignItems: 'center'}}>
             <Image source={image} style={styles.image} />
             <View style={{
              // paddingVertical:10,
             paddingVertical: hp('1.25%'),
              //  paddingLeft:5,
              //  paddingLeft:hp('1%'), 
                // marginLeft: 5,
                marginLeft: wp('2%'),
                }}>
             <Text style={styles.txt}>{title}</Text>
             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent:'space-between', 
              paddingTop:5,
               gap:10
               }}>
                 <View style={{flexDirection:'row', alignItems:'center'}}>
                   <Feather name="clock" size={10} color="black" />
                   <Text style={styles.txt1}>Time:  <Text style={styles.txt2}>{time}</Text></Text>
                 </View>
                 <View style={{flexDirection:'row', alignItems:'center',
                  //  marginLeft:15,
                   marginLeft: wp('3.5%'),
                   }}>
                    <FontAwesome name="calendar" size={10} color="black"  />
                   <Text style={styles.txt1}>Date:  <Text style={styles.txt2}>{date}</Text></Text>
                 </View>
                 </View>
                 </View>
                 </View>
               </View>
       
  )
}

export default Activities

const styles = StyleSheet.create({
     activitiescontainer:{
      width:wp('78%'),
    // width:305,
    // height:65,
    height:hp('8%'),
    backgroundColor:'#DBEEFF',
    // marginVertical:20,
    // marginTop:5,
    marginTop: hp('0.6%'),
    borderRadius:8,
    // marginRight:10,
    marginRight: wp('2.7%'),
    // paddingRight:20,
    paddingRight: wp('5%'),
  },
  image: {
    // width: 50,
    width: wp('13%'),
    height: hp('5%'),
    borderRadius: 13,
    resizeMode: 'contain',
    // backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    // marginLeft: 10,
    marginLeft: wp('2.7%'),
    // marginTop:10,
  },  
 txt:{
  // fontSize:12,
  fontSize: wp('3.1%'),
  fontWeight: '500',
  color:'black',
 fontFamily: 'Manrope',
  
 },
 txt1:{
  // fontSize:10,
  fontSize: wp('2.6%'),
  fontWeight: '400',
  color:'black',
  marginHorizontal: 6,
  fontFamily: 'Manrope',
 },
 txt2:{
  // fontSize:8,
  fontSize: wp('2%'),
  fontWeight: '400',
  color:'black',
  fontFamily: 'Manrope',
 },
 itemTextStyle:{
  color:'black',
  fontFamily: 'Manrope',
 },
})