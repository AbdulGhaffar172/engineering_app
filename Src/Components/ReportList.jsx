import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ReportList = ({ colors, image, reportName, projectName, createdBy, containerColor }) => {
  return (
    <View style={[styles.container, { backgroundColor: containerColor }]}>
      <View style={styles.innercontainer}>
        <LinearGradient colors={colors} style={styles.iconContainer}>
          <Image source={image} style={styles.icon} />
        </LinearGradient>

        <View style={styles.textSection}>
          <View style={styles.textRow}>
            <Text style={styles.bold}>Report Name:</Text>
            <Text style={styles.value}>{reportName}</Text>
          </View>
          <View style={styles.textRow}>
            <Text style={styles.bold}>Project Name:</Text>
            <Text style={styles.value}>{projectName}</Text>
          </View>
          <View style={styles.textRow}>
            <Text style={styles.bold}>Created By:</Text>
            <Text style={styles.value}>{createdBy}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ReportList;
const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('79.7%'),
    borderRadius: 11,
    paddingVertical: 5,
    paddingLeft: 20,
    marginBottom: 15,
  },
  innercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    // width: 40,
    width: wp('10%'),
    // height: 40,
    height: hp('4.95%'),
    borderRadius: 6.67,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    // width: 20,
    width: wp('5%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  textSection: {
    marginTop: 5,
    marginLeft: 16,
    flex: 1,
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  bold: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: '#000',
    // width: 90, 
    width: wp('23%'),
    fontFamily: 'Manrope',
  },
  value: {
    // fontSize: 10,
    
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: '#000',
    flexShrink: 1, 
    fontFamily: 'Manrope',
  },
});