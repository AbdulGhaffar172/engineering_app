import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ExpensesComponent = ({  title, date, company, status, containerColor, badgeColor, onPress }) => {
  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: containerColor }]} onPress={onPress}>
      <View style={styles.row}>
        <View>
          <Text style={styles.invoiceNumber}>{title}</Text>
          <Text style={styles.amount}>{company}</Text>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.date}>{date}</Text>
            <LinearGradient
        colors={badgeColor} // pass as array
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.statusBadge}
      >
        <Text style={styles.statusText}>{status}</Text>
      </LinearGradient>
        </View>
      </View>

      
    </TouchableOpacity>
  );
};

export default ExpensesComponent;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
   width:wp('80%'),
    // height: 60,
    height:hp('7.4%'),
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
    fontSize:hp('1.75%'),
    color: 'black',
    fontWeight: '500',
    marginBottom:4,
    fontFamily:'Manrope'
  },
  date: {
    fontWeight:'400',
    // fontSize: 10,
    fontSize:hp('1.5%'),
    color: '#000000',
    fontFamily:'Manrope',
    marginBottom: 4,
  },
  amount: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily:'Manrope'
  },
  statusBadge: {
    alignSelf: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 5,
  },
  statusText: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    color: 'white',
    fontWeight: '500',
    fontFamily:'Manrope'
  },
});