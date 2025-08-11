import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const InputWithDropdown = ({icon, title, item, placeholder}) => {
  const [value, setValue] = useState(null);

  const items = item;

  return (
    <View style={{ marginTop: 10 }}>
       <View style={{flexDirection:'row', alignItems:'center'}}>
          {icon}
            <Text style={{
              // fontSize:14,
              fontSize: hp('1.75%'),
               fontWeight:'500',  color:'black', fontFamily: 'Manrope', marginLeft:10}}>{title}:</Text>
            </View>

      <Dropdown
        style={styles.dropdown}
        containerStyle={styles.dropdownContainer}
        selectedTextStyle={styles.selectedTextStyle}
        placeholderStyle={styles.placeholderStyle}
        itemContainerStyle={styles.itemContainerStyle}
        itemTextStyle={styles.itemTextStyle}
        showsVerticalScrollIndicator={false}
        data={items}
        maxHeight={hp('20%')}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={value}
        onChange={(item) => {
          setValue(item.value);
        }}
        renderRightIcon={() => (
          <MaterialIcons name="arrow-drop-down" size={24} color="black" />
        )}
      />
    </View>
  );
};

export default InputWithDropdown;

const styles = StyleSheet.create({
  labelText: {
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
    marginLeft: 10,
  },
  dropdown: {
    backgroundColor: '#F2F2F2',
    marginVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
    width: wp('80%'),
    height: hp('5.9%'),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  dropdownContainer: {
    borderRadius: 10,
  },
  selectedTextStyle: {
    fontSize: hp('1.5%'),
    color: 'black',
    fontFamily: 'Manrope',
  },
  placeholderStyle: {
    fontSize: hp('1.5%'),
    color: '#00000080',
    fontFamily: 'Manrope',
  },
  itemContainerStyle: {
    // paddingVertical: hp('0.3%'),
    // paddingHorizontal: wp('4%'),
  },
  itemTextStyle: {
    color: 'black',
    fontSize: hp('1.5%'),
    fontFamily: 'Manrope',
  },
});
