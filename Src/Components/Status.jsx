import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Status = ({ title, backgroundColor, bgcolor, onPress, number }) => {
  return (
    <TouchableOpacity
      style={{ ...styles.card, backgroundColor }}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={styles.row}>
        <Text style={styles.statustext}>{title}</Text>
        <View style={{ ...styles.container, backgroundColor: bgcolor }}>
          <Text style={styles.statustext}>{number}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Status;

const styles = StyleSheet.create({
  card: {
    // width: 140,
    width: wp('35.7%'),
    // height: 34,
    height: hp('4.2%'),
    borderRadius: 20,
    marginRight: 10,
    marginVertical: 20,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statustext: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '400',
    color: 'white',
    fontFamily: 'Manrope',
  },
  container: {
    // width: 26,
    width: wp('6.5%'),
    // height: 26,
    height: hp('3%'),
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
