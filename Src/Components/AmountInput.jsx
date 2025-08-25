import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import AntDesign from "react-native-vector-icons/FontAwesome5";

const AmountInput = ({ currency = "USD", initialValue = 0.0, step = 0.01 }) => {
  const [value, setValue] = useState(initialValue.toFixed(2));

  const increase = () => {
    let newVal = (parseFloat(value) || 0) + step;
    setValue(newVal.toFixed(2));
  };

  const decrease = () => {
    let newVal = (parseFloat(value) || 0) - step;
    if (newVal < 0) newVal = 0; // prevent negative
    setValue(newVal.toFixed(2));
  };

  return (
    <View style={styles.container}>
      {/* Currency Label */}
      <View style={styles.currencyBox}>
        <Text style={styles.currencyText}>{currency}</Text>
      </View>

      {/* Input Box */}
      <TextInput
        style={styles.input}
        value={value}
        keyboardType="numeric"
        onChangeText={(text) => setValue(text)}
      />

      {/* Stepper Buttons */}
      <View style={styles.stepper}>
        <TouchableOpacity onPress={increase} style={styles.arrowButton}>
          <AntDesign name="caret-up" size={18} color="gray" />
        </TouchableOpacity>
        <TouchableOpacity onPress={decrease} style={styles.arrowButton}>
          <AntDesign name="caret-down" size={18} color="gray" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AmountInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F2F2F2",
    borderRadius: 6,
    overflow: "hidden",
    height: hp("6%"),
    backgroundColor: "white",
  },
  currencyBox: {
    backgroundColor: "#F2F2F2",
    paddingHorizontal: wp("3%"),
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    borderRightWidth: 1,
    borderRightColor: "#F2F2F2",
  },
  currencyText: {
    fontSize: hp("1.8%"),
    fontWeight: "600",
    color: "#333",
  },
  input: {
    // flex: 1,
    width:'70%',
    paddingHorizontal: wp("3%"),
    fontSize: hp("1.9%"),
    color: "#000",
  },
  stepper: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderLeftWidth: 1,
    borderLeftColor: "#F2F2F2",
  },
  arrowButton: {
    paddingHorizontal: wp("2%"),
    // paddingVertical: hp("0%"),
  },
});
