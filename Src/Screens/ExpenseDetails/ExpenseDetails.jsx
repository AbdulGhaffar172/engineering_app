import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View,  } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import HeaderwTitle from '../../Components/HeaderwTitle'
import { useRoute } from '@react-navigation/native';
const ExpenseDetails = ({navigation}) => {
   const route = useRoute();
  const { status } = route.params;
  return (

    <View style={{ flex: 1, backgroundColor: '#F2F2F2', padding: 20 , }}>
        
        <HeaderwTitle title={'Expense Details'} />
        <ScrollView showsVerticalScrollIndicator={false} style={{flex:1,}}>
        
        <View style={styles.container}>
      <View style={{ backgroundColor:'#F2F2F2', borderRadius:20, padding:20,
        //  height: 231 ,
         height: hp('28.7%'),
         }}>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Project Name:</Text>
                </View>
                <View>
                <Text style={styles.text}>Gulberg Height</Text>
                </View>
            </View>
             <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Expense No:</Text>
                </View>
                <View>
                <Text style={styles.text}>49343525</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Company:</Text>
                </View>
                <View>
                <Text style={styles.text}>Smart Build Pvt. Ltd.</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Expense Date:</Text>
                </View>
                <View>
                <Text style={styles.text}>15/05/2025</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Reference No:</Text>
                </View>
                <View>
                <Text style={styles.text}>726778</Text>
                </View>
            </View>
            <View style={{flexDirection:'row', marginBottom:10}}>
                <View style={{width: wp('30%')}}>
                <Text style={styles.heading}>Payment:</Text>
                </View>
                <View>
                <Text style={styles.text}>$1090</Text>
                </View>
            </View>
            
           
           
                
            </View>
      </View>
       <View style={{marginTop:20, backgroundColor:'white', borderRadius:20,  padding: 20 }}>
         <Text style={styles.Topic}>
                Notes:
            </Text>
            <View style={styles.field}>
                <Text style={styles.heading1}>Construction of a four-story commercial office building including parking, HVAC, electrical, and landscaping.</Text>
            </View>
        </View>
      <View style={{marginTop:20, backgroundColor:'white', borderRadius:20,  padding: 20 }}>
         <Text style={styles.Topic}>
                Status:
            </Text>
            <View style={styles.field}>
                <Text style={styles.heading1}>Pending</Text>
            </View>
        </View>
        <View style={{marginTop:20, backgroundColor:'white', borderRadius:20,  padding: 20 }}>
         <Text style={styles.Topic}>
                Attachments:
            </Text>
            <View style={styles.field1}>
                <Image source={require('../../Asesst/pdf.png')} style={{
                    // width: 12.29,
                    width:wp('3.3%'),

                    //  height: 16.5,
                     height:hp('2.3%'),
                    marginRight: 10,
                     }} />
                <Text style={styles.heading1}>Majid Raffique.pdf</Text>
            </View>
        </View>

      {status === 'Pending' && (
  <View style={{marginHorizontal:20, flexDirection:'row', alignItems:'center', width: wp('100%')}}>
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
  )
}

export default ExpenseDetails

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        height: 273,
        // height: hp('70.5%'),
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