import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const InputWithDropdown = ({ icon, title, item, placeholder, onSelect }) => {
  const [selected, setSelected] = useState(null); // store full object

  return (
    <View style={{ marginTop: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {icon}
        <Text style={styles.labelText}>
          {title}:
        </Text>
      </View>

      <Dropdown
        style={styles.dropdown}
        containerStyle={styles.dropdownContainer}
        selectedTextStyle={styles.selectedTextStyle}
        placeholderStyle={styles.placeholderStyle}
        itemContainerStyle={styles.itemContainerStyle}
        itemTextStyle={styles.itemTextStyle}
        showsVerticalScrollIndicator={false}
        data={item}
        maxHeight={hp('20%')}
        labelField="label"   // what is shown in dropdown
        valueField="id"      // unique identifier
        placeholder={placeholder}
        value={selected?.id} // show selected item
        onChange={(selectedItem) => {
          setSelected(selectedItem); // store full object
          if (onSelect) {
            onSelect(selectedItem);  // ✅ return full object with id, label, value
          }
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
  itemContainerStyle: {},
  itemTextStyle: {
    color: 'black',
    fontSize: hp('1.5%'),
    fontFamily: 'Manrope',
  },
});
