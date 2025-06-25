import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Password from '../../Components/Password';
import CustomButton from '../../Components/CustomButton';
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ChangePassword = ({navigation}) => {
  return (
    <View style={{flex: 1, padding: 10}}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          // width: 30,
        width: wp('7.5%'),
          // height: 30,
          height: hp('3.7%'),
          borderRadius: 30,
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          marginVertical: 10,
        }}>
        <AntDesign name="arrowleft" size={22} color="black" />
      </TouchableOpacity>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Create new password</Text>
          <Text style={styles.text1}>
            Your password must be different{'\n'}
            from previous used password.
          </Text>
        </View>
        <View>
          <Text
            style={{
              // fontSize: 14,
              fontSize: hp('1.75%'),
              fontWeight: '400',
              marginLeft: 10,
              color: 'black',
              marginTop: 10,
              fontFamily: 'Manrope',
            }}>
            Current Password
          </Text>
          <View style={{}}>
          <Password
            placeholder={'Enter Your Current Password'}
            title={'Current Password'}
          />
          </View>
        </View>
        <Text style={{ fontSize: hp('1.75%'), fontWeight: '400', marginLeft: 10, color: 'black', marginTop: 10, fontFamily: 'Manrope', }}>
            New Password
        </Text>
        <Password placeholder={'Enter Your Password'} title={'New Password'} />
        <Text style={{ fontSize: hp('1.75%'), fontWeight: '400', marginLeft: 10, color: 'black', marginTop: 10, fontFamily: 'Manrope', }}>
            Confirm Password
        </Text>
        <Password
          placeholder={'Enter Your Confirm Password'}
          title={'Confirm Password'}
        />
        <Text style={styles.text2}>Both password must match.</Text>
        <Button
          title={'Reset Password'}
          onPress={() => navigation.navigate('DrawerNavigation')}
        />
      </View>
    </View>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('95%'),
    // height:612,
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 15,
    paddingHorizontal: 8,
    paddingRight:0,
    paddingBottom: 20,
    elevation: 1,
  },
  textContainer: {
    paddingHorizontal: 10,
    marginVertical: 20,
  },
  text: {
    fontWeight: '600',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text1: {
    fontWeight: '600',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    // marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text2: {
    marginTop: 7,
    fontWeight: '400',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    marginBottom: 30,
    marginLeft: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
});
