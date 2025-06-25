import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Card = ({ backgroundColor, work, img, About, Priority, date, percentage, workPercentage }) => {
  return (
    <View style={{ ...styles.card, backgroundColor }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={styles.container}>
          <Image source={require('../Asesst/repair.png')} style={styles.repairimg} />

          <Text style={styles.text}>
            {work}
          </Text>
        </View>
        <View>
          <Image source={img} style={styles.image} />
        </View>

      </View>
      <View style={styles.text1}>
        <Text style={{color:'black', 
          fontSize:hp('1.7%'),
          // fontSize:14,
           fontWeight:'500', fontFamily: 'Manrope',}}>{About}</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between',
        //  marginTop: 20 ,
         marginTop: hp('2.4%'),
         }}>
        <View style={styles.container}>

          <AntDesign name="arrowdown" size={10} color="white" style={styles.arrowcontainer} />
          <Text style={styles.text}>
            {Priority} Priority
          </Text>
        </View>
        <View style={styles.datecontainer}>
  <FontAwesome name="calendar" size={10} color="black"  />
  <Text style={styles.text}>Due:{date}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
  {/* Responsive container with 50% width of screen */}
  <View style={{ width: wp('50%') }}>
    {/* Full width loading bar */}
    <View style={styles.loadingbar}>
      {/* Inner bar width is based on percentage */}
      <View style={[styles.innerloadingbar, { width: `${percentage}%` }]} />
    </View>
  </View>

  {/* Percentage Text */}
  <Text style={styles.percentagetext}>{percentage}%</Text>
</View>

      {/* <View style={{flexDirection:'row', justifyContent:'space-between', marginTop: 10, alignItems:'center'}}>
        <View style={{width: wp ('50%')}}>
      <View style={styles.loadingbar}>
        <View style={[styles.innerloadingbar, { width: `${percentage/1.1}%` }]}></View>
       
      </View>
      </View>
      <Text style={styles.percentagetext}>{percentage}%</Text>
      </View> */}
    </View>
  )
}

export default Card

const styles = StyleSheet.create({
  card: {
    // width: 260,  
    width: wp('69%'),
    // height: 180,
    height: hp('22.3%'),
    borderRadius: 19,
    marginRight: 10, 
    marginRight: wp('2.7%'),
    // paddingHorizontal:15,
    paddingHorizontal: wp('3.7%'),
    // paddingVertical:15,
    paddingVertical: hp('1.8%'),
    
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    
  },

  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    // width: 100,
    width: wp('25.7%'),
    // height: 26,
    height: hp('3.2%'),
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 10,
    // paddingHorizontal: 10,
    paddingHorizontal: wp('1.5%'),

  },
  repairimg: {
    // width: 11,
    width: wp('2.7%'),
    // height: 12,
    height: hp('1.5%'),
    resizeMode: 'contain',
  },
  image: {
    // width: 26,
    width: wp('6.5%'),
    // height: 26,
    height: hp('3.2%'),
    borderRadius: 13,
    resizeMode: 'contain',
    // padding: 5,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    // fontSize: 10,
    fontSize: wp('2.6%'),
    fontWeight: '400',
    // marginLeft: 5,
    marginLeft: wp('1.5%'),
    color: 'black',
    fontFamily: 'Manrope',
  },
  text1: {
    // fontSize: 14,
    fontSize: wp('1.7%'),
    fontWeight: '500',
    // marginLeft: 5,
    marginLeft: wp('1.5%'),
    // marginTop: 10,
    marginTop: hp('1.2%'),
    color: 'black',
    fontFamily: 'Manrope',
  },
  arrowcontainer: {
    // width: 12,
    // height: 12,
    backgroundColor: '#82A448',
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    // paddingHorizontal: 1,
    paddingHorizontal: wp('0.2%'),
    // paddingVertical: 1,
    paddingVertical: hp('0.15%'),
    // marginLeft: 5,
    marginLeft: wp('1.3%'),
  },
  datecontainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    // width: 115,
    width: wp('29.3%'),
    // height: 26,
    height: hp('3.2%'),
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 10,
    // paddingHorizontal: 10,
    paddingHorizontal: wp('2.6%'),

  },
  // loadingbar:{
  //   width: wp('50%'),
  //   // height: 6,
  //   height: hp('0.8%'),
  //   backgroundColor: 'white',
  //   borderRadius: 20,
  // },
  // innerloadingbar:{
  //   width: wp('40%'),
  //   // height: 6,
  //    height: hp('0.8%'),
  //   backgroundColor: '#32546E',
  //   borderRadius: 20,
    
  // },
  // percentagetext:{
  //   // fontSize: 10,
  //   fontSize: wp('2.6%'),
  //   fontWeight: '400',
  //   // marginLeft: 5,
  //   marginLeft: wp('1.5%'),
  //   color: 'black',
  //   // marginTop: -5
  // },
  loadingbar: {
  width: '100%', // fill parent (which is 50% of screen)
  height: hp('0.8%'),
  backgroundColor: 'white',
  borderRadius: 20,
  overflow: 'hidden', // clip overflow of inner bar
},

innerloadingbar: {
  height: hp('0.8%'),
  backgroundColor: '#32546E',
  borderRadius: 20,
},

percentagetext: {
  fontSize: wp('2.6%'),
  fontWeight: '400',
  marginLeft: wp('1.5%'),
  color: 'black',
},

})