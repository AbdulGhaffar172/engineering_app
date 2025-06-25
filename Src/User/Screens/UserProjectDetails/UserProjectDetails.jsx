import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import UserTopTabNavigation from '../../Navigations/UserTopTabNavigation/UserTopTabNavigation';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const UserProjectDetails = ({navigation}) => {
  return (
    <View style={{flex:1, padding:20}}>
        
      <HeaderwTitle title="Project Details" />
      <View style={styles.container}>
        <Image source={require('../../../Asesst/Profile.png')} style={styles.profile}/>
        <View style={{marginLeft:20}}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
            <Text style={styles.heading}>
            Inspection Welded
            </Text>
            <View style={styles.open}>
                <Text style={{color:'white',
                    // fontSize:8,
                                       fontSize: hp('1.1%'),
                     fontWeight:'400', fontFamily: 'Manrope',}}>
                    Open
                </Text>
            </View>
            </View>
            <View style={{flexDirection:'row', alignItems:'center', marginBottom:15}}>
                <Image source={require('../../../Asesst/date.png')} style={
                    {
                         // width: 8,
                                            width: wp('2%'),
                                            //  height: 8,
                                             height: hp('1.1%'),
                      marginRight: 5}}/>
            
            <Text style={{color:'black', 
                //  fontSize:8,
                                fontSize: hp('1.1%'),
                 fontWeight:'500', fontFamily: 'Manrope', }}>
                Added Date: 01/01/2023
            </Text>
            </View>
        </View>
        {/* <View style={styles.edit}>
            <Text style={{color:'white',fontSize:10, fontWeight:'500'}}>
                Edit
            </Text>
            <AntDesign name="edit" size={10} color="white" />
        </View> */}
      </View>
      <View style={styles.top}>
        <UserTopTabNavigation/>
      </View>
    </View>
  )
}

export default UserProjectDetails

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'white',
        marginVertical: 20,
        borderRadius: 20,
       // height: 100,
        height: hp('12.5%')
    },
    profile: {
      // width: 60,
        width: wp('15%'),
        // height: 60,
        height: hp('7.5%'),
        borderRadius: 25,
    },
    heading:{
        fontSize: 14,
        fontWeight: '500',
        // marginLeft: 5,
        color: 'black',
        fontFamily: 'Manrope',
        // marginLeft:-5
    },
    edit:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#7CAABB',
        padding: 3,
        paddingHorizontal: 7,
        borderRadius: 7,
           // marginBottom:40,
        marginBottom: hp('3.8%'),
        // width: 56,
        width: wp('14%'),
    },
    open:{
        backgroundColor: '#7CAABB',
        justifyContent: 'center',
        borderRadius: 4,
        alignItems: 'center',
               // width: 40,
        width: wp('10%'),
        // height:15,
        height: hp('2%'),
        marginBottom:10
    },
    top:{
        flex:1,
        backgroundColor: 'white',
        borderRadius: 20,
    }
})