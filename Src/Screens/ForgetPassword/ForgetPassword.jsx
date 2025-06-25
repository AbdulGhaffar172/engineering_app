import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import  AntDesign from 'react-native-vector-icons/AntDesign';
import InputEmail from '../../Components/InputEmail';
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const ForgetPassword = ({navigation}) => {
  return (
    <View style={{flex:1, backgroundColor:'white',  padding:10}}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <View style={styles.backiconcontainer}>
          <AntDesign name="arrowleft" size={21} color="#2C3E50" style={{alignSelf:'center', marginTop:5}}/>
          
      </View>
      </TouchableOpacity>
      <Text style={styles.text}>Forgot Password</Text>
      <InputEmail placeholder={'Enter Your email address'}/>
      
        <Text style={styles.text1}>Your confirmation code will be sent to your email address.</Text>
      
      <Button title={'Send'} onPress={() => navigation.navigate('OtpScreen')}/>
        
    </View>
  )
}

export default ForgetPassword

const styles = StyleSheet.create({
  backiconcontainer:{
    marginTop: 30,
    marginLeft: 10,
    // width: 30,
    width:wp('8%'),
    // height:30,
    height:hp('3.7%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    marginBottom: 20,
  },
  text:{
    // fontSize: 16,
    fontSize:hp('1.98%'),
    fontWeight: '500',
    marginLeft: 20,
    marginTop: 20,
    marginBottom:5,
    color:'#000000',
    fontFamily: 'Manrope',
  },
  text1:{
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '400',
    marginLeft: 20,
    // marginBottom: 50,
    marginBottom: hp('6.1%'),
    color:'black',
    fontFamily: 'Manrope',
  },
})