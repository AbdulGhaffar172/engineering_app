import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons'; 
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const TodoListComponent = ({title, subtitle, thirdtitle, chatboxtitle, containerColor , onPress}) => {
  const [checked, setChecked] = useState(false);

  const toggleCheckbox = () => {
    setChecked(!checked);
  };

  return (
    <View style={styles.wrapper}>
      {/* Custom Checkbox */}
      

      {/* Info Container */}
      <View style={[styles.container, { backgroundColor: containerColor }]}>
        <View style={styles.innercontainer}>
        <TouchableOpacity onPress={toggleCheckbox} style={styles.checkboxContainer}>
        <View style={styles.checkboxOuter}>
          {checked && (
            <View style={styles.checkboxInner}>
              <Ionicons name="checkmark-outline" size={18} color="black"  style={{textAlign:'center'}}/>
            </View>
          )}
        </View>
      </TouchableOpacity>
          

          <View style={styles.textcontainer}>
            <Text style={styles.text1}>{title}</Text>
            <Text style={styles.text2}>{subtitle}</Text>
            <View style={styles.row}>
            <Text style={styles.text4}>{thirdtitle}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 30 }}>
                              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center'}} onPress={onPress}>
              <Ionicons name="chatbox-ellipses-outline" size={12} color="black" />
            
            </TouchableOpacity>
            
                                <Text style={styles.text3}>{chatboxtitle}</Text>
                              </View>
            </View>
          </View>
          {/* </TouchableOpacity> */}
        </View>
      </View>
    </View>
  );
};

export default TodoListComponent;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
 
  checkboxOuter: {
    // width: 16,
    width: wp('4.2%'),
    // height: 16,
    height: hp('2%'),
    // borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    // width: 20,
    // width: wp('6%'),
    // height: 20,
    height: hp('2.5%'),
    // borderRadius: 9,
    // backgroundColor: 'white', 
    // alignSelf: 'center',
    textAlign: 'center',
    justifyContent: 'center',

    alignItems: 'center',
  },
  container: {
    flex: 1,
    // height: 80,
    height: hp('9.9%'),
    borderRadius: 11,
    // justifyContent: 'center',
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
 
 
  textcontainer: {
 marginLeft: 20,
  },
  text1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  checkboxContainer:{
      flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    },
  text2: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginVertical: 5,
    fontFamily: 'Manrope',
  },
  text4: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  text3: {
    // fontSize: 10,
    fontSize : hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 7,
    fontFamily: 'Manrope',
  },
  row:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // width:'70%',
    width:wp('30%'),
  }
});