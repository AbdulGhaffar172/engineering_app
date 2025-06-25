import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
// import { useNavigation } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const SplashScreen = ({ navigation }) => {
    // const navigation = useNavigation();

    useEffect(() => {
        const timer = setTimeout(() => {
            // Navigate to the next screen after 3 seconds
            navigation.navigate('LoginScreen');
        }, 
        1000
      );

        return () => clearTimeout(timer); // Cleanup the timer on unmount
    }, []);
  return (
    <View >
      <ImageBackground source={require('../../Asesst/background.png')} style={styles.imageBackground} resizeMode='cover'  >
      <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0, 0, 0, 0.8)', width:'100%', height:'100%'}}>
        <Image source={require('../../Asesst/logo.png')} style={styles.logo} />
        </View>
      </ImageBackground>    
    </View>
  )
}

export default SplashScreen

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