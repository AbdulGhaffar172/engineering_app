import { StyleSheet, Text, View, Image } from 'react-native';
import React, { useState } from 'react';
import { Dropdown } from 'react-native-element-dropdown';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const CompanyDropDown = ({icon,company,title, placeholder}) => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  const companies = company

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
       {icon}
        <Text style={styles.label}>{title}</Text>
      </View>

      <Dropdown
  style={styles.dropdown}
  data={companies}
  labelField="label"
  valueField="value"
  placeholder={placeholder}
  placeholderStyle={styles.placeholder}
  selectedTextStyle={styles.selectedText}
  itemTextStyle={styles.itemText} 
  value={selectedCompany}
  onChange={(item) => setSelectedCompany(item.value)}
/>

    </View>
  );
};

export default CompanyDropDown;

const styles = StyleSheet.create({
  container: {
    marginVertical: hp('1.1%'),
  },
  label: {
    fontSize: hp('1.75%'),
    color: 'black',
    fontFamily: 'Manrope',
    fontWeight: '500',
    marginLeft: 10,
  },
  icon: {
    width: wp('4%'),
    height: hp('2.2%'),
  },
  dropdown: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    paddingHorizontal: wp('4%'),
    height: hp('5.5%'),
    marginTop: hp('1%'),
    
  },
  placeholder: {
    color: '#00000080',
    fontSize: hp('1.5%'),
    paddingLeft:7,
  },
  selectedText: {
    color: 'black',
    fontSize: hp('1.5%'),
    paddingLeft:7,
  },
  itemText: {
  color: 'black',
  fontSize: hp('1.5%'),
  paddingLeft:7,
},

});