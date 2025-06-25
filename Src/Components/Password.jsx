import { StyleSheet, Text, View ,TextInput, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Entypo from 'react-native-vector-icons/Entypo';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Password = ({ placeholder, onchangeText, value }) => {
const [isPasswordVisible, setIsPasswordVisible] = useState(false);

return (
    <View style={{ padding:10}}>
        {/* <Text style={{ fontSize: 14, fontWeight: '400', marginLeft: 10, color: 'black', marginTop: 10 }}>
            {title}
        </Text> */}
        <View style={styles.passwordContainer}>
            <TextInput
                placeholder={placeholder}
                secureTextEntry={!isPasswordVisible}
                style={styles.input}
                placeholderTextColor={'#000000'}
                onChangeText={onchangeText}
                value={value}
            />
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                {isPasswordVisible ? (
                  
                //   <Entypo name="eye" size={20} color="black" / 
                <Image
                    source={require('../Asesst/Variant2.png')}
                    style={styles.icon}
                    
                    />

                ) : (
                   
                    <Image
                    source={require('../Asesst/eye.png')}
                    style={styles.icon}
                />
                )}
            </TouchableOpacity>
        </View>
    </View>
);
}
export default Password

const styles = StyleSheet.create({
    input: {
        // fontSize: 14,
        fontSize:hp('1.75%'),
        fontWeight:'400',
        // height: 56,
           height:hp('6.8%'),
        // width: '95%',
        width:wp('80%'),
        
        backgroundColor:'#F2F2F2',
        borderRadius: 12,
        fontFamily: 'Manrope',
        paddingHorizontal: 20,
        color: 'black',
      },
      passwordContainer:{
        // width:wp('90%'),
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems: 'center',
        backgroundColor:'#F2F2F2',
        borderRadius: 12,
        // height: 56,
           height:hp('6.8%'),
        // marginLeft: 10,
        // marginTop:10,
        // marginBottom: 10,
        paddingRight: 20,
      },
      icon:{
        // width: 15,
        width: wp('4%'),
        // height: 11,
        height: hp('1.5%'),
        resizeMode: 'contain',
        
      },
})