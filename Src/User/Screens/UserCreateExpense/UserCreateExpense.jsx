import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import InputwTitle from '../../../Components/InputwTitle';
import CustomButton from '../../../Components/CustomButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import InputWithDropdown from '../../../Components/InputWithDropdown';
import DateTimePicker from '@react-native-community/datetimepicker';

import AmountInput from '../../../Components/AmountInput';
import APIS from '../../../lib/API';
const UserCreateExpense = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [toDate, setToDate] = useState(new Date());
  const [attachments, setAttachments] = useState([]);
  const [company, setCompany] = useState();
  const [category, setCategory] = useState();
  const [attachment, setAttachment] = useState(null);
   const [project, setProject] = useState();
   const [amount, setAmount] = useState(0);
   const [ref, setRef] = useState('');
   const [notes, setNotes] = useState('');
 const handleDocumentPick = async () => {
  try {
    const result = await pick({
      type: [types.allFiles], // You can filter to types.pdf or types.images
      allowMultiSelection: true, // Optional
    });

    if (result && result.length > 0) {
      setAttachments(prev => [...prev, ...result]);
    }
  } catch (err) {
    console.warn('Document pick error:', err);
  }
};
const removeAttachment = index => {
  setAttachments(prev => prev.filter((_, i) => i !== index));
};

const Company = [
    { label: "DAE", value: "DAE", id: 1 },
    { label: "NADIC", value: "NADIC", id: 2 },
  ];
  const Category = [
    { label: "General Expense", value: "General Expense", id: 1 },
    { label: "Salaries & Wages", value: "Salaries & Wages", id: 2 },
    { label: "Utilities", value: "Utilities", id: 3 },

  ];
const Project = [
    { label: "Inventory System", value: "Inventory System", id: 1 },
    { label: "Software house", value: "Software house", id: 2 },
    { label: "Welfare Site", value: "Welfare Site", id: 3 },

  ];


// Add this function inside UserCreateExpense component
const Expense = async () => {
  try {
    const formData = new FormData();
    formData.append("company_id", company?.id || 2);   // from dropdown
    formData.append("project_id", project?.id || 1);   // from dropdown
    formData.append("reference_no", ref || "78793");   // from state
    formData.append("amount", amount);                 // from AmountInput
    formData.append("note", notes || "");              // from Notes input
    formData.append("currency", 1);                    // hardcoded
    formData.append("category", category?.id || 1);    // from dropdown
    formData.append("status", 1);                      // default
    formData.append(
      "date",
      toDate.toISOString().split("T")[0] // YYYY-MM-DD format
    );

    // If you need to upload file attachments
    if (attachment) {
      formData.append("file", {
        uri: attachment.uri,
        name: attachment.name || "attachment.jpg",
        type: "image/jpeg", // adjust type if needed
      });
    }

    const response = await fetch(APIS.expenses, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        // 👇 DON'T set Content-Type manually when using FormData
      },
      body: formData,
    });

    const data = await response.json();
    console.log("✅ Expense Created:", data);

    if (response.ok) {
      Alert.alert("Success", "Expense created successfully!");
      navigation.goBack();
    } else {
      Alert.alert("Error", data.message || "Failed to create expense");
    }
  } catch (error) {
    console.error("❌ Submit error:", error);
    Alert.alert("Error", "Something went wrong!");
  }
};



  return (
    <View style={{flex: 1, padding: 20}}>
      <HeaderwTitle title="Create New Expense" />
      <ScrollView
        style={{
          marginTop: 20,
          backgroundColor: 'white',
          borderRadius: 20,
          paddingHorizontal: 20,
        }}>
        <InputWithDropdown
          title={'Project Name'}
          placeholder={'Select Project Name'}
          item={Project}
            onSelect={(item) => setProject(item)}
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
        <InputWithDropdown
          title={'Company'}
          placeholder={'Select Company'}
        item={Company}
            onSelect={(item) => setCompany(item)}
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
         <InputWithDropdown
          title={'Category'}
          placeholder={'Select Category'}
        item={Category}
            onSelect={(item) => setCategory(item)}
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
                  width: wp('5.1%'),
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
                  width: wp('4%'),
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
              onChangeText={setRef}
              value={ref}
            />
          </View>
        </View>
       {/* ✅ Amount Section */}
<View style={{ marginTop: 15 }}>
  <View style={{flexDirection:'row', alignItems:'center', marginBottom:10}}>
     <Image
      source={require("../../../Asesst/Cost.png")}
      style={{
        width: wp("5.95%"),
        height: hp("2.8%"),
        marginRight: 15,
      }}
    />
  <Text style={styles.label}>Amount</Text>

  </View>
  <View style={{ flexDirection: "row", alignItems: "center", width:"90%" }}>
   
    <AmountInput
      currency="USD"
      initialValue={amount}
      step={0.01}
      onChangeValue={setAmount}
    />
  </View>
</View>


        <View style={{marginVertical: 10}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              source={require('../../../Asesst/Description.png')}
              style={{
                // width:14,
                width: wp('3.7%'),
                //  height:20,
                height: hp('2.54%'),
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
            onChangeText={setNotes}
            value={notes}
          />
        </View>
       
      </ScrollView>
      <View style={{alignSelf: 'center', marginTop: 10}}>
        <CustomButton
          name="Next"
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
              <TouchableOpacity onPress={handleDocumentPick}>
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
                Expense()
              }}>
              <Text style={styles.closeButtonText}>Submit</Text>
              {/* <AntDesign name="arrowright" size={20} color="white" /> */}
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
    fontSize: hp('1.75%'),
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
    uploadContainer: {
    width: wp("80%"),
    alignSelf: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingVertical: hp("4%"),
    paddingHorizontal: wp("5%"),
    marginTop: hp("2%"),
    marginBottom: hp("2%"),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  innerBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: wp("10%"),
    height: wp("10%"),
    marginBottom: hp("1%"),
  },
  label: {
    color: "#000",
    fontSize: hp("1.8%"),
    fontFamily: "Manrope-Medium",
  },
  previewImage: {
    width: wp("100%"),
    height: hp("15%"),
    borderRadius: 10,
    alignSelf: "center",
  },
  img: {
    width: wp("70%"),
    height: hp("12%"),
    borderRadius: 10,
  },
});
