import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Swipeable } from 'react-native-gesture-handler';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';

const TestReport = ({ Test, Location, Elev, Moist, Dens, index }) => {
  const backgroundColors = ['#E6F7FF', '#F4EDFF', '#FFF4E1']; // Alternating row colors

  const renderLeftActions = () => {
    return (
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.deleteButton} onPress={() => {}}>
          <AntDesign name="delete" size={10} color="#FF5D5D" />
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton} onPress={() => {}}>
          <AntDesign name="edit" size={10} color="white" />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Swipeable renderLeftActions={renderLeftActions} leftThreshold={0} overshootLeft={true}>
      
      <View style={styles.container}>
        <View style={styles.row}>
          {/* Test Number Cell */}
          <View style={[styles.cell, { width: wp('10%'), backgroundColor: backgroundColors[index % 3] }]}>
            <Text style={styles.testNumber}>Test</Text>
             <Text style={styles.testNumber}>{Test}</Text>
          </View>

          {/* Right Section: 2 Rows */}
          <View style={[styles.rightContainer, { backgroundColor: backgroundColors[index % 3], width: wp('90%') }]}>
            {/* Top Row: Location */}
            <View style={styles.locationRow}>
              <Text style={styles.locationText}>{Location}</Text>
            </View>

            {/* Bottom Row: Elev, Moist, Dry Dens */}
            <View style={styles.infoRow}>
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>Elev {Elev}</Text>
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>Moist = {Moist}%</Text>
              </View>
              <View style={styles.infoBox1}>
                <Text style={styles.infoText}>Dry Dens = {Dens} PCF</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Swipeable>
  );
};

export default TestReport;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: 'black',
    // borderBottomWidth: 0.5,
      borderTopWidth: 0.5,
    // marginVertical: hp('0.5%'),
    // marginHorizontal: wp('1%'),
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    borderWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('2%'),
      borderBottomWidth: 0,
      borderRightWidth: 0.5,
      borderLeftWidth: 0.5,
  },
  rightContainer: {
    borderWidth: 1,
    borderColor: 'black',
    borderBottomWidth:0.5,

    
  },
  locationRow: {
    borderBottomWidth: 1,
    borderColor: 'black',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('2%'),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoBox: {
    width: '33.33%',
    borderRightWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('1.3%'),
  },
  infoBox1: {
    width: '33.33%',
    // borderRightWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('1.3%'),
  },
  testNumber: {
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  locationText: {
    fontSize: hp('1.6%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  infoText: {
    fontSize: hp('1.4%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  actionsContainer: {
    justifyContent: 'space-between',
    paddingLeft: 10,
    height: hp('5.6%'),
    width: wp('19%'),
  },
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#FFBFBF',
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('14.4%'),
    height: hp('2.5%'),
    borderRadius: 5,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#7CAABB',
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('14.4%'),
    height: hp('2.5%'),
    borderRadius: 5,
  },
  actionText: {
    color: '#FF5D5D',
    fontWeight: '500',
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
  editText: {
    color: 'white',
    fontWeight: '500',
    fontSize: hp('1.25%'),
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
});
