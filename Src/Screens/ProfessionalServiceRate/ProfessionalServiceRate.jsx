import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useState, useRef } from 'react';
import AddButton from '../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Dropdown } from 'react-native-element-dropdown';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const local_data = [
  { id: '1', label: 'Chief Engineer' },
  { id: '2', label: 'Senior Engineer' },
  { id: '3', label: 'Technician' },
];

const ProfessionalServiceRate = () => {
  const [entries, setEntries] = useState([
    { service: 'Chief Engineer', unit: '1hr', rate: '$ 05.00' },
    { service: 'Senior Engineer', unit: '1 day', rate: '$ 66.00' },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newEntry, setNewEntry] = useState({ service: '', unit: '', rate: '' });

  const listRef = useRef(); // For scrolling main list

  const handleAddEntry = () => {
    if (!newEntry.service || !newEntry.unit || !newEntry.rate) return;

    const updated = [...entries, newEntry];
    setEntries(updated);
    setNewEntry({ service: '', unit: '', rate: '' });
    setModalVisible(false);

    // Scroll to end after entry is added
    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 300);
  };

  return (
    <View style={styles.container}>
      <AddButton
        title="Add More"
        icon={<AntDesign name="plus" size={11} color="white" />}
        onPress={() => setModalVisible(true)}
      />

      <ScrollView ref={listRef} showsVerticalScrollIndicator={false}>
        {entries.map((entry, index) => (
          <View style={styles.dropdownWrapper} key={index}>
            <View style={styles.serviceRow}>
              <Image source={require('../../Asesst/Service.png')} style={styles.serviceIcon} />
              <Text style={styles.serviceText}>Service:</Text>
              <Text style={styles.infoText}>{entry.service}</Text>
            </View>
            <View style={styles.serviceRow}>
              <Image source={require('../../Asesst/Unit.png')} style={styles.serviceIcon} />
              <Text style={styles.serviceText}>Unit:</Text>
              <Text style={styles.infoText}>{entry.unit}</Text>
            </View>
            <View style={styles.serviceRow}>
              <Image source={require('../../Asesst/Cost.png')} style={styles.serviceIcon} />
              <Text style={styles.serviceText}>Cost:</Text>
              <Text style={styles.infoText}>{entry.rate}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={{ paddingBottom: 10 }} showsVerticalScrollIndicator={false}>
              <View style={{alignSelf:'flex-end'}}>
                <AntDesign name="close" size={15} color="black" onPress={() => setModalVisible(false)} />
              </View>
              {/* Service */}
              <View style={styles.labelRow}>
                <Image source={require('../../Asesst/Service.png')} style={styles.serviceIcon} />
                <Text style={styles.label}>Service</Text>
              </View>
              <Dropdown
                style={styles.dropdown}
                containerStyle={styles.dropdownContainer}
                showsVerticalScrollIndicator={false}
                selectedTextStyle={styles.selectedTextStyle}
                placeholderStyle={styles.placeholderStyle}
                itemContainerStyle={styles.itemContainerStyle}
                itemTextStyle={styles.itemTextStyle}
                renderRightIcon={() => (
                  <MaterialCommunityIcons name="chevron-down" size={20} color="#000" style={styles.iconStyle} />
                )}
                data={local_data}
                // maxHeight={150}
                maxHeight={hp('22%')}
                labelField="label"
                valueField="id"
                placeholder="Select Service"
                value={local_data.find(item => item.label === newEntry.service)?.id}
                onChange={item => setNewEntry(prev => ({ ...prev, service: item.label }))}
              />

              {/* Unit */}
              <View style={styles.labelRow}>
                <Image source={require('../../Asesst/Unit.png')} style={styles.serviceIcon} />
                <Text style={styles.label}>Unit</Text>
              </View>
              <TextInput
                placeholder="e.g. 1hr"
                placeholderTextColor="#00000080"
                style={styles.input}
                value={newEntry.unit}
                onChangeText={text => setNewEntry(prev => ({ ...prev, unit: text }))}
              />

              {/* Rate */}
              <View style={styles.labelRow}>
                <Image source={require('../../Asesst/Cost.png')} style={styles.serviceIcon} />
                <Text style={styles.label}>Rate</Text>
              </View>
              <TextInput
                placeholder="e.g. $100"
                placeholderTextColor="#00000080"
                style={styles.input}
                value={newEntry.rate}
                onChangeText={text => setNewEntry(prev => ({ ...prev, rate: text }))}
                keyboardType="numeric"
              />
            </ScrollView>

            <TouchableOpacity onPress={handleAddEntry} style={styles.saveButton}>
              <Text style={{fontSize: hp('1.75%'), color: 'white', fontWeight: '600' }}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfessionalServiceRate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical:10,
  },
  dropdownWrapper: {
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    marginTop: 10,
    padding: 20,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  serviceIcon: {
    // width: 19,
    width: wp('5%'),
    // height: 20,
    height: hp('2.5%'),
    marginRight: 10,
  },
  serviceText: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  infoText: {
    color: '#00000080',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    marginLeft: 10,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    padding: 20,
    // maxHeight: '80%',
    maxHeight: hp('80%'),
    margin: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  label: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  dropdown: {
    // height: 38,
    height: hp('4.7%'),
    borderRadius: 14,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    justifyContent: 'center',
    marginVertical: 10,
  },
  dropdownContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
  },
  placeholderStyle: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    color: '#00000080',
    fontWeight: '400',
    fontFamily: 'Manrope',
  },
  selectedTextStyle: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    color: 'black',
    fontWeight: '400',
    fontFamily: 'Manrope',
  },
  itemContainerStyle: {
    // height: 55,
    // height: hp('6.1%'),
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  itemTextStyle: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    color: 'black',
    fontFamily: 'Manrope',
    fontWeight: '400',
  },
  iconStyle: {
    position: 'absolute',
    right: 1,
  },
  input: {
    // width: '100%',
    width: wp('79.5%'),
    // height: 40,
    height: hp('5%'),
    
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 15,
    marginBottom: 15,
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: 'black',
  },
  saveButton: {
    backgroundColor: '#7CAABB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    // width:'40%',
    width:wp('32%'),
    alignSelf:'center'
  },
});
