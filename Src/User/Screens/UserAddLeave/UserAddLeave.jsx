import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Dimensions,
  Image,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import InputwTitle from '../../../Components/InputwTitle';
import CustomButton from '../../../Components/CustomButton';

const UserAddLeave = ({navigation}) => {
  return (
    <View style={{flex: 1, padding: 20}}>
      <HeaderwTitle title={'Edit Leave Request'} />
      <View
        style={{
          backgroundColor: 'white',
          marginVertical: 20,
          borderRadius: 20,
          padding: 20,
        }}>
        <InputwTitle
          title={'Leave Category'}
          placeholder={'Sick Leave'}
          icon={
            <Image
              source={require('../../../Asesst/DateFormat.png')}
              style={{
                // width:20,
                width: wp('5%'),
                //  height:18,
                height: hp('2.14%'),
              }}
            />
          }
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: wp('95%'),
          }}>
          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:14,
                  width: wp('4%'),
                  //  height:20,
                  height: hp('2%'),
                  marginRight: 10,
                }}
              />
              <Text style={styles.sectionTitle}>Start Date:</Text>
            </View>
            <View
              style={[
                styles.textInput,
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  //  width:'60%',
                  width: wp('35%'),
                },
              ]}>
              <TextInput
                placeholder="15/05/2025"
                placeholderTextColor={'#00000080'}
                style={styles.textInput}
              />
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:14,
                  width: wp('4%'),
                  //  height:20,
                  height: hp('2%'),
                  marginRight: 10,
                }}
              />
            </View>
          </View>
          <View
            style={{
              // marginRight:60,
              marginRight: wp('15.5%'),
              marginLeft: wp('1%'),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:14,
                  width: wp('4%'),
                  //  height:20,
                  height: hp('2%'),
                  marginRight: 10,
                }}
              />
              <Text style={styles.sectionTitle}>End Date:</Text>
            </View>
            <View
              style={[
                styles.textInput,
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: wp('35%'),
                },
              ]}>
              <TextInput
                placeholder="15/05/2025"
                placeholderTextColor={'#00000080'}
                style={styles.textInput}
              />
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:14,
                  width: wp('4%'),
                  //  height:20,
                  height: hp('2%'),
                  marginRight: 10,
                }}
              />
            </View>
          </View>
        </View>
        <View style={{marginVertical: 10}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              source={require('../../../Asesst/reason.png')}
              style={{
                // width:14,
                width: wp('4.2%'),
                //  height:20,
                height: hp('1.9%'),
                marginRight: 10,
              }}
            />
            <Text style={styles.sectionTitle1}>Reason:</Text>
          </View>
          <TextInput
            placeholder="Construction of a four-story commercial office building including parking, HVAC, electrical, and landscaping."
            placeholderTextColor={'#00000080'}
            style={styles.textArea}
            multiline={true}
          />
        </View>
      </View>
      <View
        style={{
          alignItems: 'center',
          // marginTop: 40,
          marginTop: hp('5%'),
        }}></View>
      <View
        style={{
          alignItems: 'center',
          position: 'absolute',
          bottom: 40,
          width: wp('100%'),
        }}>
        <CustomButton name={'Submit'} onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};

export default UserAddLeave;

const styles = StyleSheet.create({
  sectionTitle: {
    // fontSize: 15,
    fontSize: hp('1.9%'),
    fontWeight: '600',
    // marginLeft: 5,
    marginVertical: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  sectionTitle1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    // marginLeft: 5,
    marginVertical: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  textArea: {
    backgroundColor: '#F2F2F2',
    marginVertical: 10,
    padding: 10,
    borderRadius: 10,
    // height: 100,
    height: hp('12.54%'),
    textAlignVertical: 'top',
    color: 'black',
  },

  textInput: {
    backgroundColor: '#F2F2F2',
    marginVertical: 10,
    padding: 10,
    // paddingLeft:20,
    borderRadius: 10,
    width: '100%',
    width: wp('25%'),
    height: 48,
    //   marginLeft:10,
    color: 'black',
  },
});
