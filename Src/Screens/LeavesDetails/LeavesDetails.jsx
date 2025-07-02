import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import HeaderwTitle from '../../Components/HeaderwTitle';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useRoute } from '@react-navigation/native';

const LeavesDetails = ({ navigation }) => {
  const route = useRoute();
  const { status } = route.params;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title="Leaves Details" />

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {/* Profile Section */}
        <View style={styles.container}>
          <View style={{ flexDirection: 'row' }}>
            <Image source={require('../../Asesst/resourceinfo.png')} style={styles.img} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.text1}>George</Text>
              <Text style={styles.text2}>Smart Build Pvt. Ltd.</Text>
              <Text style={styles.datetext}>john.smith@example.com</Text>
            </View>
          </View>
        </View>

        {/* Leave Details Card */}
        <View style={styles.container1}>
          <View style={{ backgroundColor: '#F2F2F2', borderRadius: 20, padding: 20, height: hp('24.7%') }}>
            {[
              { label: 'Leave Category', value: 'Gulberg Height' },
              { label: 'Apply Date', value: '49343525' },
              { label: 'Start Date', value: 'Smart Build Pvt. Ltd.' },
              { label: 'End Date', value: '15/05/2025' },
              { label: 'Duration', value: '726778' }
            ].map((item, index) => (
              <View style={{ flexDirection: 'row', marginBottom: 10 }} key={index}>
                <View style={{ width: wp('30%') }}>
                  <Text style={styles.heading}>{item.label}:</Text>
                </View>
                <View>
                  <Text style={styles.text}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Reason */}
        <View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
          <Text style={styles.Topic}>Reason:</Text>
          <View style={styles.field}>
            <Text style={styles.heading1}>Construction of a four-story commercial office building</Text>
          </View>
        </View>

        {/* Status */}
        <View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
          <Text style={styles.Topic}>Status:</Text>
          <View style={styles.field}>
            <Text style={styles.heading1}>{status}</Text>
          </View>
        </View>

        {/* Action Buttons (only if Pending) */}
        {status === 'Pending' && (
          <View style={{ marginHorizontal: 20, flexDirection: 'row', alignItems: 'center', width: wp('100%') }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
            <LinearGradient
              colors={['#8EC7FC', '#8EC7FC']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.statusBadge}
            >
              <Text style={styles.statusText}>Approved</Text>
            </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.goBack()}>
            <LinearGradient
              colors={['#FA8B9F', '#FA8B9F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.statusBadge}
            >
              <Text style={styles.statusText}>Reject</Text>
            </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default LeavesDetails;


const styles = StyleSheet.create({
    container: {
            // width: '100%',
            width: wp('90%'),
            // height: 100,
            height: hp('12.5%'),
            backgroundColor: 'white',
            borderRadius: 20,
            marginTop: 20,
            // marginBottom: 15,
            padding: 20,
            elevation: 1,
            flexDirection:'row',
            justifyContent:'space-between',
            // alignItems:'center'
    
          },
          img:{
            borderColor:'#F2F2F2',
            borderWidth:2,
            borderRadius:30,
            // width: 60,
            width: wp('15%'),
            // height: 60,
            height: hp('7.5%'),
            resizeMode: 'contain',
          },
          editButton: {
            flexDirection: 'row',
            backgroundColor: '#7CAABB',
            justifyContent: 'center',
            alignItems: 'center',
            // width: 56,
            width: wp('14.4%'),
            // height: 20,
            height: hp('2.5%'),
           borderRadius: 5
          },
          editText: {
            color: 'white',
            fontWeight: '500',
            // fontSize: 10,
            fontSize: hp('1.5%'),
            marginRight: 5,
            fontFamily: 'Manrope',
          },
          text1:{
            marginBottom: 5,
            // fontSize: 16,
            fontSize: hp('1.98%'),
            fontWeight: '600',
            color:'black',
            fontFamily: 'Manrope',
          },
          text2:{
            marginBottom: 5,
            // fontSize: 12,
            fontSize: hp('1.5%'),
            fontWeight: '500',
            color:'black',
            fontFamily: 'Manrope',
          },
          datetext:{
            // fontSize: 8,
            fontSize: hp('1.1%'),
            fontWeight: '500',
            marginLeft: 5,
            color:'black',
            fontFamily: 'Manrope',
          },
            container1: {
        // width: '100%',
        width: wp('90%'),
        // height: 243,
        height: hp('30.5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop:20,
    
        // marginBottom: 15,
        padding: 20,
        
      },
      heading:{
        fontSize: hp('1.75%'),
        fontWeight: '500',
        fontFamily: 'Manrope',
        color: '#000000',
        marginBottom: 5,
      },
       heading1:{
        fontSize: hp('1.75%'),
        fontWeight: '500',
        fontFamily: 'Manrope',
        color: '#000000',
        // marginBottom: 5,
      },
      text: {
        fontSize: hp('1.5%'),
        fontWeight: '400',
        fontFamily: 'Manrope',
        color: '#000000',
      },
      Topic:{
        fontSize: hp('2%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
        marginBottom: 10,
        marginLeft: 10,
        
    },
    field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        padding: 20,

    },
    field1:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        padding: 20,
    
        flexDirection:'row',
        alignItems:'center',

    },
statusBadge: {
  paddingHorizontal: wp('3%'),
  paddingVertical: hp('1.5%'),
  borderRadius: 11.25,
  alignItems: 'center',
  justifyContent: 'center',
  width: wp('30%'),
  margin: 20,

},

  statusText: {
    // fontSize: 10,
    fontSize:hp('1.98%'),
    color: 'white',
    fontWeight: '500',
    fontFamily:'Manrope'
  },
})