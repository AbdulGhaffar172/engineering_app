import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ResourcesActivities = ({ colors, image, title, timetitle, datetitle, containerColor }) => {
    
  return (
    <View style={[styles.container, { backgroundColor: containerColor }]}>
      <View style={styles.innercontainer}>
        <LinearGradient colors={colors} style={styles.card}>
          
            <Image source={image} style={styles.img} />
          
        </LinearGradient>

        <View style={styles.textcontainer}>
          <Text style={styles.text1}>{title}</Text>
          <View style={styles.subtextcontainer}>
          <View style={styles.timecontainer}>
            <Feather name="clock" size={10} color="black" style={{alignSelf:'center'}}/>
           <Text style={styles.text2}><Text style={styles.datetext}>Time: </Text>{timetitle}</Text>
           </View>
           <View style={styles.datecontainer}>
            <MaterialCommunityIcons name="calendar-month-outline" size={10} color="black" style={{alignSelf:'center'}}/>
           <Text style={styles.text2}><Text style={styles.datetext}>Date:  </Text>{datetitle}</Text>
           </View>
      
          </View>
        </View>
      </View>
    </View>
    
  );
};

export default ResourcesActivities ;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('79.7%'),
    // height: 70,
    height: hp('8.65%'),
    borderRadius:10,
    justifyContent: 'center',
    marginBottom: 20,
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  card: {
    // width: 40,
    width: wp('10%'),
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
 
  img: {
    // width: 16,
    width: wp('3.8%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  textcontainer: {
    marginLeft: 20,
  },
  text1: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  text2: {
    // marginTop: 5,
    marginLeft:5,
    // fontSize: 8,
    fontSize: hp('1%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  subtextcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',

    marginTop:5

  },
  timecontainer: {
    flexDirection: 'row',

  
  },
  datecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft:25
  },
  datetext: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
});