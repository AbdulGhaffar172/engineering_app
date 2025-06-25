import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Button from '../../Components/Button';
// import { useNavigation } from '@react-navigation/native';

const Invoice = ({ route, navigation }) => {
//   const navigation = useNavigation();

  const handlePress = (title) => {
    navigation.navigate('InvoiceStepScreen', { title });
  };

  return (
    <View style={{flex:1, justifyContent:'space-between', paddingBottom:20}}>
    <View style={styles.container}>
      <TouchableOpacity style={styles.field} onPress={() => handlePress('Invoice Info')}>
        <Text style={styles.text}>Invoice Info</Text>
        <Ionicons name="chevron-forward-outline" size={20} color="black" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.field} onPress={() => handlePress('Bill Info')}>
        <Text style={styles.text}>Bill Info</Text>
        <Ionicons name="chevron-forward-outline" size={20} color="black" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.field} onPress={() => handlePress('Shipping Info')}>
        <Text style={styles.text}>Shipping Info</Text>
        <Ionicons name="chevron-forward-outline" size={20} color="black" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.field} onPress={() => handlePress('Detailed Invoice Summary')}>
        <Text style={styles.text}>Detailed Invoice Summary</Text>
        <Ionicons name="chevron-forward-outline" size={20} color="black" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.field} onPress={() => handlePress('Accounts Details')}>
        <Text style={styles.text}>Accounts Details</Text>
        <Ionicons name="chevron-forward-outline" size={20} color="black" />
      </TouchableOpacity>
    </View>
    <View style={styles.buton}>
        <Button title={'Save'}/>
      </View>
    </View>
  );
};

export default Invoice;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 20,
  },
  field: {
    // width: '100%',
    width: wp('80%'),
    // height: 48,
    height: hp('6%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  text: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '500',
    color: 'black',
  },
  buton:{
    // width: '100%',
    width: wp('40%'),
    // height: 48,
    height: hp('6%'),
    alignSelf:'center',
  }
});
