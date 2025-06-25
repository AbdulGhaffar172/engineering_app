import { StyleSheet, Text, View, Image, TouchableOpacity, Modal } from 'react-native'
import React,{useState} from 'react'
import InvoiceInput from '../../Components/InvoiceInput'
import DateTimePicker from '@react-native-community/datetimepicker';
import Button from '../../Components/Button';
import AddButton from '../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const AccountDetails = ({navigation}) => {

    const handleFilePick = async () => {
        try {
          const result = await DocumentPicker.pick({
            allowMultiSelection: false,
            type: [DocumentPicker.types.allFiles],
          });
          if (result.length > 0) {
            setSelectedFile(result[0]);
            console.log('Selected file:', result[0]);
          }
        } catch (err) {
          if (DocumentPicker.isCancel(err)) {
            console.log('User cancelled document picker');
          } else {
            console.error('Document Picker Error:', err);
          }
        }
      };
     const [modalVisible, setModalVisible] = useState(false);
      const [selectedFile, setSelectedFile] = useState(null);
  return (
    <View style={{
      // height:'70%',
     height:hp('60%'),
      }} >
    <View style={{flex:1, backgroundColor:'white', padding:20, marginTop:20, borderRadius:20}}>
       
      <InvoiceInput title={'Payment Acceptance'} placeholder={'check'}/>
       <InvoiceInput title={'Account Number'} placeholder={'  20200000048598'}/>
         <InvoiceInput title={'E-mail'} placeholder={'abc123@gmail.com'}/>
          <InvoiceInput title={'Phone NUmber'} placeholder={'(123) 456-7890'}/>
       
    </View>
    <View style={{
    //  width:150,
           width:wp('38%'),
           //  height:40,
            height:hp('5%'),
       alignSelf:'center', marginTop:20  }}>
    <Button title={'Next'} 
    onPress={() => setModalVisible(true)}
    />
        </View>
         <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
              >
                <View style={styles.modalWrapper}>
                  <View style={styles.modalContent}>
                    <View>
                    <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'#F2F2F2', padding:5, borderRadius:30,
                      //  width:'100%',
                       width:wp('80%'),
                       }}>
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={{
                              // width:30,
                              width:wp('6.5%'),
                              //  height:30,
                               height:hp('3%'),
                                borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                                <AntDesign name="arrowleft" size={20} color="black" />
                            </TouchableOpacity>
                            <Text style={{color:'black', fontSize: hp('1.98%'), fontWeight:'700', fontFamily: 'Manrope',}}>
                                Add Documents
                            </Text>
                            <TouchableOpacity onPress={() => {setModalVisible(false)}} style={{
                              // width:30,
                              width:wp('10%'),
                              //  height:30,
                               height:hp('3%'),
                                borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                                <Text style={{color:'black', fontSize:hp('1.925%'), fontWeight:'500', fontFamily: 'Manrope',}}>
                                  Skip
                                </Text>
                            </TouchableOpacity>
                          </View>
                          </View>
                    <TouchableOpacity style={styles.uploadBox} onPress={handleFilePick}>
                      <Image source={require('../../Asesst/Upload.png')} style={styles.uploadIcon} />
                      <Text style={styles.uploadText}>
                        {selectedFile ? selectedFile.name : 'Upload Logo here'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() =>{ setModalVisible(false),  navigation.goBack()}}
                    >
                      <Text style={styles.closeButtonText}>Save</Text>
                      {/* <AntDesign name="arrowright" size={20} color="white" /> */}
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
    </View>
  )
}

export default AccountDetails

const styles = StyleSheet.create({
    modalWrapper: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  modalContent: {
    // width: '90%',
    width: wp('90%'),
    // height: 330,
    height: hp('35%'),
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    // fontSize: 18,
    fontSize: hp('2.2%'),
    fontWeight: '700',
    color: '#000',
    // marginBottom: 20,
    fontFamily: 'Manrope',
  },

  uploadBox: {
    // width: '100%',
    width: wp('80%'),
    // height: 140,
    height: hp('15%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  uploadText: {
    marginTop: 10,
    fontSize: hp('1.75%'),
    color: 'black',
    fontWeight: '600',
    textAlign: 'center',
  },
  closeButton: {
    // flexDirection: 'row',
    backgroundColor: '#32546E',
    // width:120,
    width: wp('30%'),
    // height:40,
    height:hp('5%'),
    borderRadius: 10,
    // paddingVertical: 10,
    // paddingHorizontal: 30,
    alignItems:'center',
    justifyContent: 'center',
  },
   uploadIcon:{
    // width: 50,
    width: wp('10%'),
    // height: 50,
    height: hp('7%'),
    borderRadius: 13,
    resizeMode: 'contain',
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    // marginBottom:10,
  },
   closeButtonText: {
    fontSize: hp('1.75%'),
    color: '#fff',
    fontWeight: '600',
    marginRight: 5,
    fontFamily: 'Manrope',
  },
})