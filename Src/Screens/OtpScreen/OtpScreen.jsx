import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import  AntDesign  from 'react-native-vector-icons/AntDesign';
import { OtpInput } from 'react-native-otp-entry';
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const OtpScreen = ({navigation}) => {
  return (
    <View style={{flex:1, backgroundColor:'white',  padding:10}}>
 
     <TouchableOpacity onPress={() => navigation.goBack()}>
             <View style={styles.backiconcontainer}>
               <AntDesign name="arrowleft" size={21} color="#2C3E50" style={{alignSelf:'center', marginTop:5}}/>   
           </View>
           </TouchableOpacity>
           <View style={{ fles:1,justifyContent:'center', alignItems:'center'}}>
            <Text style={styles.text}>
            Enter 4  digit OTP
            </Text>
            <Text style={styles.text1}>Enter the OTP code  from the  phone just sent you.</Text>
           </View>
           <OtpInput
            numberOfDigits={4}
            autoFocus={false}
  hideStick={false}
  secureTextEntry={false}
  theme={{
    containerStyle: styles.container,
    pinCodeContainerStyle: styles.pinCodeContainer,
    pinCodeStyle: styles.pinCode,
      pinCodeTextStyle: styles.pinCodeText,
    // pinCodeFocusedStyle: styles.pinCodeFocused,
    focusedPinCodeContainerStyle: styles.focusedPinCodeContainerStyle,
     focusStickStyle: styles.focusStick, 
  }}
             />
           <View style={{alignItems:'center', flexDirection:'row',marginTop:10, marginLeft: 30}}>
            <Text style={styles.resendtext}>
            Didn't receive the OTP code? 
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('ForgetPassword')}>

            <Text style={[styles.resendtext, {color:'#DE3232'}]}> Resend</Text>
            </TouchableOpacity>
           </View>
           
           <Button title={'Submit'} onPress={() => navigation.navigate('LoginScreen')}/>
    </View>
  )
}

export default OtpScreen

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
        // marginBottom: 50,
        marginBottom: hp('6%'),
      },
    
text:{
    // fontSize: 16,
    fontSize:hp('1.98%'),
    fontWeight: '600',
    marginVertical: 30,
    color:'#000000',
    textAlign:'center',
    fontFamily: 'Manrope',
},
text1:{
    // fontSize: 12,
    fontSize:hp('1.5%'),
    fontWeight: '500',
    marginBottom: 20,
    color:'#000000',
    textAlign:'center',
    fontFamily: 'Manrope',
},
container:{
  // width: '80%',
  width: wp('80%'),
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'center',
},
pinCodeContainer:{
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    // width:50,
    width:wp('13%'),
    // height:50,
    height:hp('6.15%'),
    
    marginHorizontal: 20,
    borderColor: '#F2F2F2', 
    borderWidth: 1, 
},
pinCode:{
    // fontSize: 16,
    fontSize:hp('1.98%'),
    textAlign: 'center',
    color: 'black',
},
pinCodeFocused:{
  color: 'black',
borderColor: '#F2F2F2', 
    borderWidth: 2,
},
focusedPinCodeContainerStyle:{
    borderColor: '#F2F2F2', 
    borderWidth: 2,
},
pinCodeText:{
    // fontSize: 16,
    fontSize:hp('1.98%'),
    fontWeight: '600',
    textAlign: 'center',
    color: 'black',
    fontFamily: 'Manrope',
},
focusStick: {
  backgroundColor: 'black', // This sets the stick color
  // width: 1.5,     
  width:wp('0.4%'), 
  height: hp('2.5%'),            // This sets the stick width to 1
},

resendtext:{
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '400',
    color:'#000000',
    textAlign:'center',
    marginBottom: 30,
    fontFamily: 'Manrope',
},
});