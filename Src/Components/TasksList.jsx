import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import  {Swipeable}  from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const TasksList = ({ colors, image, title, subtitle, containerColor, onEdit, onDelete }) => {

    const renderLefttActions = () => {
        return (
          <View style={styles.actionsContainer}>  
            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
              <AntDesign name="delete" size={10} color="#FF5D5D" />
              <Text style={styles.actionText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.editButton} onPress={onEdit}>
              <AntDesign name="edit" size={10} color="white" />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
        );
      };
      
      
      return (
        <Swipeable
          renderLeftActions={renderLefttActions}
          leftThreshold={0}
          overshootLeft={true}
        >
          <View style={[styles.container, { backgroundColor: containerColor }]}>
            <View style={styles.innercontainer}>
              <LinearGradient colors={colors} style={styles.card}>
                <Image source={image} style={styles.img} />
              </LinearGradient>
              <View style={styles.textcontainer}>
                <Text style={styles.text1}>{title}</Text>
                <Text style={styles.text2}>{subtitle}</Text>
              </View>
            </View>
          </View>
        </Swipeable>
      );
      

};

export default TasksList;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('79.7%'),
    // height: 60,
    height: hp('7.4%'),
    borderRadius: 11,
    justifyContent: 'center',
    marginBottom: 15,
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  card: {
    // width: 40,
    width: wp('10%'),
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  img: {
    // width:16.22,
  width: wp('4%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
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
  text2: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginTop: 8,
    fontFamily: 'Manrope',
  },
//   actionsContainer: {
//     marginTop: 5,
//     justifyContent: 'space-between',
//     // alignItems: 'center',
//     height: 45, // ensures full swipe height
//   },
  actionsContainer: {
    marginTop: 5,
    justifyContent:'space-between' ,// 👈 ensure buttons are side by side
    // alignItems: 'center',
    paddingLeft: 10,    
    // height: 45,
    height: hp('5.6%'),
    // width: 75,
    width: wp('19%'),
  },
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#FFBFBF',
    justifyContent: 'center',
    alignItems: 'center',
    // width: 55,
    width: wp('14.4%'),
    // height: 20,
    height: hp('2.5%'),
    borderRadius: 5,
    // marginRight: 5,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#7CAABB',
    justifyContent: 'center',
    alignItems: 'center',
    // width: 55,
    width: wp('14.4%'),
    // height: 20,
    height: hp('2.5%'),
   borderRadius: 5
  },
  actionText: {
    color: '#FF5D5D',
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
  editText: {
    color: 'white',
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
});