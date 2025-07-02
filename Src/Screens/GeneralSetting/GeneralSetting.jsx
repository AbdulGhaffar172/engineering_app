import { StyleSheet, Text, View, TouchableOpacity, Switch, Modal, TextInput, Pressable, Image } from 'react-native'
import React, { useState } from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import Icon from 'react-native-vector-icons/Feather';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const GeneralSetting = () => {
   const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [toneEnabled, setToneEnabled] = useState(false);

    const [showDateTimeModal, setShowDateTimeModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <View style={{flex:1, padding:20}}>
      <View>
        <HeaderwTitle title="General Setting" />
      </View>
      <View style={styles.container}>
      <Text style={styles.heading}>Setting</Text>

      <View style={styles.settingItem}>
        <Image source={require('../../Asesst/Notification.png')} style={{
          // width:16,
          width: wp('4.3%') ,
          //  height:19.2,
           height:hp('2.4%'),
            marginRight:17}} />
        <Text style={styles.label}>Notification and Reminder</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#ccc', true: '#0a4d80' }}
          thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
        />
      </View>

      <View style={styles.settingItem}>
        <Image source={require('../../Asesst/Tone.png')} style={styles.icon} />
        <Text style={styles.label}>Task Completion Tone</Text>
        <Switch
          value={toneEnabled}
          onValueChange={setToneEnabled}
          trackColor={{ false: '#ccc', true: '#0a4d80' }}
          thumbColor={toneEnabled ? '#fff' : '#f4f3f4'}
        />
      </View>

      <TouchableOpacity style={styles.settingItem}  onPress={() => setShowDateTimeModal(true)}>
        <Image source={require('../../Asesst/TimeFormat.png')} style={{
          // width:20,
          width: wp('5.3%'),
          //  height:20,
           height: hp('2.54%'),
            marginRight:17}} />
        <Text style={styles.label}>Time Format</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingItem}
      onPress={() => setShowDateTimeModal(true)}>
        <Image source={require('../../Asesst/DateFormat.png')} style={
          {
            // width:19.6, 
            width: ('6.4%'),
          // height:17,
          height: hp('2.1%'),
           marginRight:19}} />
        <Text style={styles.label}>Date Format</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingItem}
      onPress={() => setShowDeleteModal(true)}>
        <Image source={require('../../Asesst/Delete.png')} style={{
          // width:16.45, 
          width: wp('4.25%'),
          // height:19.05,
          height:hp('2.4%'),
           marginRight:22}} />
        <Text style={styles.label}>Delete Account</Text>
      </TouchableOpacity>
    </View>
    <Modal visible={showDateTimeModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
            <Text style={styles.text1}>Set Date/Time</Text>
            <View style={{
              // width:20, 
              width:wp('5%'),
              // height:20, 
              height:hp('2.5%'),
              borderRadius:10, backgroundColor:'#F2F2F2', justifyContent:'center', alignItems:'center' }}>
              <Icon name='x' size={12} color='black' onPress={() => setShowDateTimeModal(false)} />
            </View>
            </View>

            <View style={styles.row1}>
              <Icon name="calendar" size={20} style={styles.icon} />
              <Text style={styles.text}>Set Date</Text>
            </View>
            <View style={styles.row}>
              
              <TextInput placeholder="DD" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <Text style={{color:'black', fontWeight:'bold', fontFamily: 'Manrope',}}>/</Text>
              <TextInput placeholder="MM" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <Text style={{color:'black', fontWeight:'bold', fontFamily: 'Manrope',}}>/</Text>
              <TextInput placeholder="YYYY" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
            </View>
<View style={styles.row1}>
              <Icon name="clock" size={20} style={styles.icon} />
              <Text style={styles.text}>Set Time</Text>
            </View>
            
            <View style={styles.row}>
              {/* <Text style={styles.text}>Set Time:</Text> */}
              <TextInput placeholder="05" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <Text style={{color:'black', fontWeight:'bold', fontFamily: 'Manrope',}}>:</Text>
              <TextInput placeholder="00" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <TextInput placeholder="AM" placeholderTextColor={'black'} style={styles.input} />
            </View>
<View style={styles.row1}>
              <Icon name="clock" size={20} style={styles.icon} />
              <Text style={styles.text}>End Time</Text>
            </View>
            <View style={styles.row}>
              {/* <Text style={styles.text}>End Time:</Text> */}
              <TextInput placeholder="05" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <Text style={{color:'black', fontWeight:'bold', fontFamily: 'Manrope',}}>:</Text>
              <TextInput placeholder="00" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" />
              <TextInput placeholder="PM" placeholderTextColor={'black'} style={styles.input} />
            </View>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setShowDateTimeModal(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.saveButton}
              onPress={() => setShowDateTimeModal(false)}>
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal: Delete Confirmation */}
      <Modal visible={showDeleteModal} transparent animationType="fade">
        <View style={styles.modalOverlay1}>
          <View style={styles.confirmContainer}>
            <Text style={styles.modalTitle}>
              Are you sure you want to delete{'\n'}Account?
            </Text>
            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setShowDeleteModal(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.saveButton}>
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default GeneralSetting

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    // flex: 1,
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 15,
    paddingBottom:40,
  },
  heading: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '500',
    // marginBottom: 20,
    color: 'black',
    fontFamily: 'Manrope',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomColor: '#0000000D',
    borderBottomWidth: 0.5,
  },
  icon: {
    // width: 20,
    width: wp('5.23%'),
    // height:20,
    height:hp('2.5%'),
    color: 'black',
    marginRight: 15,
  },
  label: {
    flex: 1,
    // fontSize: 12,
    fontSize: hp('1.5%'),
    color: 'black',
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
   modalOverlay1: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 20,
  },
   modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  confirmContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 25,
  },
  modalTitle: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '500',
    marginBottom: 15,
    textAlign: 'center',
    color: 'black',
    fontFamily: 'Manrope',
  },
  row: {
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
    gap: 10,
  },
   row1: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
  },
  input: {
    // width: 50,
    width: wp('13%'),
    // height:50,
    height:hp('6.15%'),
    marginHorizontal:6,
    borderRadius: 4,
    textAlign: 'center',
    backgroundColor: '#F2F2F2',
    color:'black'
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,

  },
  cancelButton: {
    backgroundColor: '#1e3d58',
    padding: 10,
    borderRadius: 10,
    // width: 130,
   width:wp('33%'),
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#1e3d58',
    padding: 10,
    borderRadius: 10,
    // width: 130,
    width:wp('33%'),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  text: {
    // fontSize:14, 
    fontSize: hp('1.75%'),
    fontWeight:'500',
     color:'black',
     fontFamily: 'Manrope',
    },
     text1: {
    // fontSize:14, 
    fontSize: hp('1.75%'),
    fontWeight:'500',
     color:'black',
     marginVertical:10,
     fontFamily: 'Manrope',
    },
    
})