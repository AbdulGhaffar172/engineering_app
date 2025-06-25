import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const InvoiceComponent = ({ number, title, date, amount, status, containerColor, badgeColor, onPress }) => {
  return (
    <TouchableOpacity activeOpacity={0.7} style={[styles.container, { backgroundColor: containerColor }]} onPress={onPress}>
      <View style={styles.row}>
        <View>
          <Text style={styles.invoiceNumber}>{number}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.invoiceNumber}>{title}</Text>
          <Text style={styles.amount}>{amount}</Text>
        </View>
      </View>

        <LinearGradient
        colors={badgeColor} // pass as array
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.statusBadge}
      >
        <Text style={styles.statusText}>{status}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default InvoiceComponent;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
   width:wp('80%'),
    // height: 82,
    height:hp('10.1%'),
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  invoiceNumber: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    color: 'black',
    fontWeight: '400',
    marginBottom:7,
  },
  date: {
    fontWeight:'400',
    // fontSize: 10,
    fontSize:hp('1.25%'),
    color: '#000000',
  },
  amount: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '500',
    color: 'black',
  },
  statusBadge: {
    alignSelf: 'flex-end',
    paddingHorizontal: 15,
    paddingVertical: 3,
    borderRadius: 5,
  },
  statusText: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    color: 'white',
    fontWeight: '500',
  },
});