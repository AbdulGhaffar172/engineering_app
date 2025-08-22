import { Image, ImageBackground, StyleSheet, View, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const userType = await AsyncStorage.getItem('userType');

        if (token) {
          global.UserToken = token;
          if (userType === '0') {
            navigation.replace('DrawerNavigation'); // Admin type
          } else if (userType === '1') {
            navigation.replace('UserDrawerNavigation'); // User type
          } else {
            navigation.replace('LoginScreen');
          }
        } else {
          navigation.replace('LoginScreen');
        }
      } catch (error) {
        console.error('Error checking session:', error);
        navigation.replace('LoginScreen');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      checkSession();
    }, 1000); // show splash for 1 second

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={require('../../Asesst/background.png')}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            width: '100%',
            height: '100%',
          }}
        >
          <Image source={require('../../Asesst/logo.png')} style={styles.logo} />
          {loading && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}
        </View>
      </ImageBackground>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  imageBackground: {
    // color:'black',
    backgroundColor:'black',
    // width: '100%',
    width: wp('100%'),
    // height: '100%',
    height: hp('100%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    // marginTop:30,
    width: wp ('57%'),
    height: hp ('44%'),
  //  width:246,
  //  height:225,
  },
})