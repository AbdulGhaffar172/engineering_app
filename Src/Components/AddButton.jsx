import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const AddButton = ({title, icon, onPress}) => {
  return (
    <TouchableOpacity style={{felx:1, alignSelf:'flex-end',  alignItems:'center', flexDirection:'row', justifyContent:'space-between'}}
    onPress={onPress}>
      <View style={styles.addbuttoncontainer}>
        {icon}
        <Text style={styles.addbuttontext}>{title}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default AddButton

const styles = StyleSheet.create({
    addbuttoncontainer:{
      width: wp('16.9%'),
        // width:65,
        // height:20,
        height: hp('2.7%'),
        borderRadius:5,
        padding:2,
        backgroundColor: '#7CAABB',
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        marginBottom:5
    },
    addbuttontext:{
        // fontSize:10,
        fontSize: hp('1.25%'),
        fontWeight:'500',
        color:'white',
        // marginLeft:5,
        fontFamily: 'Manrope',
        marginLeft:3
    }

})