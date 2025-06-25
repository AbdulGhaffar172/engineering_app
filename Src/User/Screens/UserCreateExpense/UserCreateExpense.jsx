import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import InputwTitle from '../../../Components/InputwTitle';
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../../Components/CustomButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
const UserCreateExpense = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [toDate, setToDate] = useState(new Date());
  const [attachments, setAttachments] = useState([]);

  const pickDocument = async () => {
    try {
      const [file] = await pick({
        allowMultiSelection: false,
        type: [types.allFiles],
      });

      if (!file || !file.uri) {
        Alert.alert('Error', 'No file selected');
        return;
      }

      // Extract a valid file name from various fallback sources
      const fileName =
        (file.name && file.name.trim()) ||
        (file.fileName && file.fileName.trim()) ||
        file.uri.split('/').pop() ||
        'Document';

      const [localCopy] = await keepLocalCopy({
        files: [{uri: file.uri, fileName: fileName}],
        destination: 'cachesDirectory',
      });

      const newAttachment = {
        uri: localCopy.uri,
        name: fileName, // <-- this will now be reliably populated
        date: `Added ${new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })}`,
        icon: require('../../Asesst/pdf.png'),
      };

      setAttachments(prev => [...prev, newAttachment]);
    } catch (err) {
      if (err.name === 'USER_CANCELED') return;
      console.error('Picker error:', err);
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const removeAttachment = indexToRemove => {
    setAttachments(prev => prev.filter((_, index) => index !== indexToRemove));
  };
  return (
    <View style={{flex: 1, padding: 20}}>
      <HeaderwTitle title="Create New Expense" />
      <View
        style={{
          marginTop: 20,
          backgroundColor: 'white',
          borderRadius: 20,
          paddingHorizontal: 20,
        }}>
        <InputwTitle
          title={'Project Title'}
          placeholder={'Pipe installation'}
          icon={
            <Image
              source={require('../../../Asesst/task1.png')}
              style={{
                // width: 18,
                width: wp('5.3%'),
                // height: 20,
                height: hp('2.5%'),
                marginRight: 15,
              }}
            />
          }
        />
        <InputwTitle
          title={'Expense No'}
          placeholder={'Pipe installation'}
          icon={
            <Image
              source={require('../../../Asesst/Expense.png')}
              style={{
                // width: 18,
                width: wp('5.3%'),
                // height: 20,
                height: hp('2.5%'),
                marginRight: 15,
              }}
            />
          }
        />
        <InputwTitle
          title={'Company'}
          placeholder={'Pipe installation'}
          icon={
            <Image
              source={require('../../../Asesst/company.png')}
              style={{
                // width: 18,
                width: wp('5.3%'),
                // height: 20,
                height: hp('2.8%'),
                marginRight: 15,
              }}
            />
          }
        />
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={styles.dateInput}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 15,
              }}>
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:20,
                  width: wp('5%'),
                  //  height:21,
                  height: hp('2.55%'),
                  marginRight: 10,
                }}
              />
              <Text style={styles.label}>Expense Date:</Text>
            </View>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowToPicker(true)}>
              <Text style={styles.dateText}>
                {toDate.toLocaleDateString('en-GB')}
              </Text>
              <Image
                source={require('../../../Asesst/Calender.png')}
                style={{
                  // width:15.5,
                  width: wp('3.9%'),
                  //  height:16,
                  height: hp('2%'),
                }}
              />
            </TouchableOpacity>
            {showToPicker && (
              <DateTimePicker
                value={toDate}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowToPicker(Platform.OS === 'ios');
                  if (selectedDate) setToDate(selectedDate);
                }}
              />
            )}
          </View>
          <View style={{marginTop: 1}}>
            <Text style={styles.label}>Reference No:</Text>
            <TextInput
              style={styles.input}
              placeholder="726778"
              placeholderTextColor={'#00000080'}
            />
          </View>
        </View>
        <InputwTitle
          title={'Payment'}
          placeholder={'Pipe installation'}
          icon={
            <Image
              source={require('../../../Asesst/Cost.png')}
              style={{
                // width: 18,
                width: wp('5.7%'),
                // height: 20,
                height: hp('2.8%'),
                marginRight: 15,
              }}
            />
          }
        />

        <View style={{marginVertical: 10}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              source={require('../../../Asesst/Description.png')}
              style={{
                // width:14,
                width: wp('3.6%'),
                //  height:20,
                height: hp('2.5%'),
                marginRight: 10,
              }}
            />
            <Text style={styles.sectionTitle1}>Notes:</Text>
          </View>
          <TextInput
            placeholder="Construction of a four-story commercial office building including parking, HVAC, electrical, and landscaping."
            placeholderTextColor={'#00000080'}
            style={styles.textArea}
            multiline={true}
          />
        </View>
      </View>
      <View style={{alignSelf: 'center', marginTop: 10}}>
        <CustomButton
          name="Save"
          onPress={() => setModalVisible(true)}
        />
      </View>
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#F2F2F2',
                  padding: 5,
                  borderRadius: 30,
                  width: wp('90%'),
                }}>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={{
                    // width:30,
                    width: wp('8%'),
                    //  height:30,
                    height: hp('3.56%'),
                    borderRadius: 30,
                    backgroundColor: 'white',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AntDesign name="arrowleft" size={24} color="black" />
                </TouchableOpacity>
                <Text
                  style={{
                    color: 'black',
                    // fontSize:16,
                    fontSize: hp('1.98%'),
                    fontWeight: '700',
                    fontFamily: 'Manrope',
                  }}>
                  Add Documents
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(false)
                  }}
                  style={{
                    // width:30,
                    width: wp('8%'),
                    // height:30,
                    height: hp('3.56%'),
                    borderRadius: 30,
                    backgroundColor: 'white',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: 'black',
                      // fontSize:10,
                      fontSize: hp('1.23%'),
                      fontFamily: 'Manrope',
                    }}>
                    Skip
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.uploadBox}>
              <TouchableOpacity onPress={pickDocument}>
                <Image
                  source={require('../../../Asesst/Upload.png')}
                  style={styles.uploadIcon}
                />
              </TouchableOpacity>

              {attachments.length === 0 ? (
                <Text style={styles.uploadText}>
                  Upload documents / Attachments here
                </Text>
              ) : (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.attachmentScrollContainer}>
                  {attachments.map((attachment, index) => (
                    <View key={index} style={styles.attachmentContainer}>
                      <Text style={styles.attachmentName}>
                        {attachment.name}
                      </Text>
                      <TouchableOpacity onPress={() =>
                         removeAttachment(index)
                         }>
                        <AntDesign name="close" size={20} color="black" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>
              )}
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {
                setModalVisible(false);
              }}>
              <Text style={styles.closeButtonText}>Next</Text>
              <AntDesign name="arrowright" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default UserCreateExpense;

const styles = StyleSheet.create({
  sectionTitle1: {
    fontSize: wp('1.75%'),
    fontWeight: '500',
    // marginLeft: 5,
    marginVertical: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  textArea: {
    backgroundColor: '#F2F2F2',
    marginVertical: 10,
    padding: 10,
    borderRadius: 10,
    // height: 100,
    height: hp('12.54%'),
    textAlignVertical: 'top',
    color: 'black',
  },
  label: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    color: 'black',
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  dateButton: {
    // width:120,
    width: wp('34.4%'),
    height: hp('5.8%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#F2F2F2',
  },
  dateText: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '400',
    color: '#00000080',
    fontFamily: 'Manrope',
  },
  input: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    paddingHorizontal: 10,
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '400',
    color: '#00000080',
    // height: 45,
    height: hp('5.9%'),
    // width:130
    width: wp('34.4%'),
    marginTop: 13,
  },
   modalWrapper: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
    alignItems: 'center',
    
  },
   modalContent: {
    width: wp('100%'),
    // height: 330,
    height: hp('40.7%'),
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    
    alignItems: 'center',
  },
   uploadBox: {
    // width: '100%',
    width: wp('90%'),
    // height: 140,
height: hp('18%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  uploadText: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    marginTop: 10,
    color: 'black',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom:33,
    fontFamily: 'Manrope',
  },
  uploadIcon:{
    // width: 50,
    weight: wp('5%'),
    // height: 50,
    height: hp('6.1%'),
    borderRadius: 13,
    resizeMode: 'contain',
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginTop:30,
  },
  attachmentScrollContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  // paddingVertical: 5,
},

attachmentContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'white',
  borderRadius: 5,
  marginHorizontal: hp('1%'),
  paddingHorizontal: hp('0.5%'),
  paddingVertical: hp('0.5%'),
},

attachmentName: {
  maxWidth: wp ('48%'),
  color: '#333',
  marginRight: 5,
},
closeButton: {
    flexDirection: 'row',
    backgroundColor: '#32546E',
    // width:120,
    width: wp('30%'),
    // height:40,
    height: hp('5%'),
    borderRadius: 10,
    // paddingVertical: 10,
    // paddingHorizontal: 30,
    alignItems:'center',
    justifyContent: 'center',
  },
   closeButtonText: {
    // fontSize: 16,
    fontSize: hp('2%'),
    color: '#fff',
    fontWeight: '600',
    marginRight: 5,
    fontFamily: 'Manrope',
  },
});
