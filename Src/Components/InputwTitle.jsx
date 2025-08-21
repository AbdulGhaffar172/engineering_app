import { StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const InputwTitle = ({ icon, title, placeholder, value, onChangeText }) => {
  return (
    <View style={{ marginTop: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {icon}
        <Text
          style={{
            fontSize: hp('1.75%'),
            fontWeight: '500',
            color: 'black',
            fontFamily: 'Manrope',
            marginLeft: 10,
          }}
        >
          {title}:
        </Text>
      </View>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={'#00000080'}
        value={value}   // <-- controlled value
        onChangeText={onChangeText} // <-- pass handler
        style={{
          backgroundColor: '#F2F2F2',
          marginVertical: 10,
          padding: 7,
          borderRadius: 10,
          color: 'black',
          paddingLeft: 20,
          height: hp('5.9%'),
          fontSize: hp('1.5%'),
          fontWeight: '400',
          fontFamily: 'Manrope',
        }}
      />
    </View>
  );
};

export default InputwTitle;

const styles = StyleSheet.create({});
