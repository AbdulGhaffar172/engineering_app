import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const TimeSheetList = ({ colors, image, title,hours,  starttimetitle, endtimetitle,  datetitle, containerColor }) => {
    
  return (
    <View style={[styles.container, { backgroundColor: containerColor }]}>
      <View style={styles.innercontainer}>
        <LinearGradient colors={colors} style={styles.card}>
          
            <Image source={image} style={styles.img} />
          
        </LinearGradient>

        <View style={styles.textcontainer}>
            <View style={styles.textcontainer1}>
          <Text style={styles.text1}>{title}</Text>
          <Text style={[styles.texthours]}><Text style={styles.timetext}>Hours:
            </Text>{hours}</Text>
          </View>
          <View style={styles.timecontainer}>
          <MaterialCommunityIcons name="calendar-month-outline" size={10} color="black" style={{alignSelf:'center'}}/>
           <Text style={styles.text3}><Text style={styles.datetext}>Date:</Text>{datetitle}</Text>
           </View>
          <View style={styles.subtextcontainer}>
          
          <View style={styles.timecontainer}>
            <Feather name="clock" size={10} color="black" style={{alignSelf:'center'}}/>
           <Text style={styles.text2}><Text style={styles.datetext}>Start Time:</Text>{starttimetitle}</Text>
           </View>
           <View style={styles.datecontainer}>
           <Feather name="clock" size={10} color="black" style={{alignSelf:'center'}}/>
            {/*  */}
           <Text style={styles.text2}><Text style={styles.datetext}>End Time:</Text>{endtimetitle}</Text>
           </View>
      
          </View>
        </View>
      </View>
    </View>
    
  );
};

export default TimeSheetList ;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal:5,
    // width: '100%',
    width: wp('79.4%'),
    // height: 70,
    height: hp('8.65%'),
    borderRadius:10,
    justifyContent: 'center',
    marginBottom: 20,
    // paddingRight:40,
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  card: {
    // width: 42,
    width: wp('10.3%'),
    // height: 43,
    height: hp('5%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
 
  img: {
    // width: 20,
    width: wp('5%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  textcontainer: {
    marginLeft: 10,
  },
  textcontainer1:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'

  },
  text1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  text2: {
    // marginTop: 5,
    marginLeft:4,
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  text3: {
    marginVertical: 5,
    marginLeft:4,
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  timetext:{
    // fontSize:12,
    fontSize:hp('1.5%'),
    fontWeight:'400',
    color:'black',
    fontFamily: 'Manrope',
  },
  texthours: {
     // fontSize:10,
    fontSize:hp('1.25%'),
    fontWeight:'300',
    color:'black',
    fontFamily: 'Manrope',
  },
  subtextcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    // marginTop:5

  },
  timecontainer: {
    flexDirection: 'row',
    // marginRight:-10,

  
  },
  datecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft:10
  },
  datetext: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
 
});