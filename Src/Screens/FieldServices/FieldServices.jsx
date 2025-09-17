import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useRef, useState, useEffect } from "react";
import AddButton from "../../Components/AddButton";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Dropdown } from "react-native-element-dropdown";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import APIS from "../../lib/API";

const local_data = [
  { id: 1, label: 'Chief Engineer' },
  { id: 2, label: 'Principal Engineer' },
  { id: 3, label: 'Chief Geologist' },
  { id: 4, label: 'Project Manager' },
  { id: 5, label: 'Project Engineer' },
];

const FieldServices = ({ onChangeEntries }) => {
  const [entries, setEntries] = useState([{ service_id: null, unit: '', rate: '' }]);
  const scrollRef = useRef();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);

  const GetServices = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.fieldservices, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Services:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setServices(formatted);
      } else {
        setServices([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetServices();
  }, []);
  // ✅ Notify parent when entries change
useEffect(() => {
    if (onChangeEntries) {
      onChangeEntries(entries);
    }
  }, [entries]);

  const handleAddEntry = () => {
    const updated = [...entries, { service: null, unit: '', rate: '' }];
    setEntries(updated);

    // Auto-scroll after new entry
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 300);
  };

  const handleUpdateEntry = (index, key, value) => {
    const updated = [...entries];
    updated[index][key] = value;
    setEntries(updated);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <AddButton
        title="Add More"
        icon={<AntDesign name="plus" size={10} color="white" />}
        onPress={handleAddEntry}
      />
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: hp("5.6%") }}
        showsVerticalScrollIndicator={false}
        key={entries.length}
      >
        {entries.map((entry, index) => (
          <View style={styles.dropdownWrapper} key={index}>
            {/* Service */}
            <View style={styles.labelRow}>
              <Image
                source={require("../../Asesst/Service.png")}
                style={styles.icon}
              />
              <Text style={styles.label}>Service</Text>
            </View>
            <Dropdown
              style={styles.dropdown}
              containerStyle={styles.dropdownContainer}
              selectedTextStyle={styles.selectedTextStyle}
              placeholderStyle={styles.placeholderStyle}
              itemContainerStyle={styles.itemContainerStyle}
              itemTextStyle={styles.itemTextStyle}
              showsVerticalScrollIndicator={false}
              renderRightIcon={() => (
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={20}
                  color="#000"
                  style={styles.iconStyle}
                />
              )}
              data={services}
              maxHeight={hp("25%")}
              labelField="label"
              valueField="id"
              placeholder="Select Service"
              value={entry.service_id}
              onChange={item => handleUpdateEntry(index, 'service_id', item.id)}
            />

            {/* Unit */}
            <View style={styles.labelRow}>
              <Image
                source={require("../../Asesst/Unit.png")}
                style={styles.icon}
              />
              <Text style={styles.label}>Unit</Text>
            </View>
            <TextInput
              placeholder="e.g. 1"
              placeholderTextColor="#00000080"
              style={styles.input}
              value={entry.unit}
              onChangeText={(text) => handleUpdateEntry(index, "unit", text)}
            />

            {/* Rate */}
            <View style={styles.labelRow}>
              <Image
                source={require("../../Asesst/Cost.png")}
                style={styles.icon}
              />
              <Text style={styles.label}>Rate</Text>
            </View>
            <TextInput
              placeholder="e.g. ₹1000"
              placeholderTextColor="#00000080"
              style={styles.input}
              value={entry.rate}
              onChangeText={(text) => handleUpdateEntry(index, "rate", text)}
              keyboardType="numeric"
            />
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default FieldServices;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingVertical: 10,
  },
  dropdownWrapper: {
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    marginTop: 15,
    padding: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  icon: {
    // width: 20,
       width: wp('5.3%'),
       // height: 20,
       height: hp('2.5%'),
  },
  label: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  dropdown: {
   // height: 40,
       height: hp('5%'),
    borderRadius: 14,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    justifyContent: 'center',
    marginBottom: 12,
  },
  dropdownContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    width: wp('61%'),
        // height: hp('5%'),
  },
  placeholderStyle: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    color: '#00000080',
    fontWeight: '400',
    fontFamily: 'Manrope',
  },
  selectedTextStyle: {
     // fontSize: 14,
    fontSize:hp('1.75%'),
    color: 'black',
    fontWeight: '400',
    fontFamily: 'Manrope',
  },
  itemContainerStyle: {
    height: hp('6.6%'),
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  itemTextStyle: {
      // fontSize: 14,
    fontSize:hp('1.75%'),
    color: 'black',
    fontFamily: 'Manrope',
    fontWeight: '400',
  },
  iconStyle: {
    position: 'absolute',
    right: 10,
  },
  input: {
    // width: '100%',
    width: wp('71%'),
    // height: 40,
    height: hp('5%'),
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 15,
    marginBottom: 15,
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: 'black',
  },
});
