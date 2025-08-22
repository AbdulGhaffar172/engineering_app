import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import InputEmail from '../../Components/InputEmail'
import Button from '../../Components/Button'
import Password from '../../Components/Password'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import DeviceInfo from 'react-native-device-info';
import APIS from '../../lib/API'
import AsyncStorage from '@react-native-async-storage/async-storage';
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (text.length === 0 || !emailRegex.test(text)) {
      setEmailError('Please enter a valid email');
    } else {
      setEmailError('');
    }
  };

  const validatePassword = (text) => {
    setPassword(text);
    if (text.length < 6) {
      setPasswordError('Password must be at least 6 characters');
    } else {
      setPasswordError('');
    }
  };

const Login = async () => {
  try {
    const deviceName = await DeviceInfo.getDeviceName(); // Get actual device name

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('device_name', deviceName || 'unknown-device');

    const response = await fetch(APIS.login, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    const data = await response.json();
    console.warn('data', data)
    global.UserToken = data?.token;
    console.warn('UserToken', global.UserToken) 
    if (response.ok) {
      const userType = data?.user?.type;
global.UserToken = data?.token;

  // Save token & userType in AsyncStorage
  await AsyncStorage.setItem('userToken', global.UserToken);
  await AsyncStorage.setItem('userType', userType);
      if (userType === '0') {
        navigation.navigate('DrawerNavigation');
      } else if (userType === '1') {
        navigation.navigate('UserDrawerNavigation');
      } else {
        alert('Unrecognized user type.');
      }
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('🚨 Error during login:', error);
    alert('Something went wrong. Please try again.');
  }
};


 const handleLogin = () => {
  if (!emailError && !passwordError && email && password) {
    Login();
  } else {
    if (!email) setEmailError('Email is required');
    if (!password) setPasswordError('Password is required');
  }
};



  return (
    <View style={styles.container}>
      <View></View>
      <View>
        <Image source={require('../../Asesst/logo.png')} style={styles.img} />
        <Text style={styles.text}>Welcome to Engineering App</Text>
        <Text style={styles.text1}>Please enter your registered email and password</Text>

        <InputEmail
          placeholder={'Email or username'}
          onchangeText={validateEmail}
          value={email}
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        <Password
          placeholder={'Password'}
          onchangeText={validatePassword}
          value={password}
        />
        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

        <TouchableOpacity onPress={() => navigation.navigate('ForgetPassword')}>
          <Text style={styles.forget}>Forgot Password?</Text>
        </TouchableOpacity>

        <Button title={'Log in'} onPress={handleLogin} />
      </View>

      <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>
        <Text style={styles.text3}>By continuing, you agree to our </Text>
        <TouchableOpacity>
          <Text style={styles.text2}>Terms and conditions</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    padding: 10,
  },
  text: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '600',
    marginLeft: 20,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text1: {
    // fontSize: 12,
    fontSize:hp('1.5%'),
    fontWeight: '500',
    marginLeft: 20,
    marginVertical: 15,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text2: {
    textAlign: 'center',
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '400',
    marginVertical: 15,
    color: '#32546E',
    textDecorationLine: 'underline',
    fontFamily: 'Manrope',
  },
  text3: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '400',
    marginVertical: 15,
    color: 'black',
    fontFamily: 'Manrope',
  },
  img: {
    // width: '16.5%',
    width: wp('18.5%'),
    // height: '10.7%',
    height: hp('6%'),
    // marginLeft: 20,
    // marginBottom: 50,
    marginBottom: hp('3.2%'),
  },
  forget: {
    fontFamily: 'Manrope',
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '500',
    color: '#DE3232',
    textAlign: 'right',
    marginRight: 15,
    marginBottom: 30,
  },
  errorText: {
    color: 'red',
    // fontSize: 12,
    fontSize:hp('1.5%'),
    marginLeft: 15,
    marginTop: -5,
    marginBottom: 10,
    fontFamily: 'Manrope',
  },
});
