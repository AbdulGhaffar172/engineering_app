import {
  FlatList,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons  from 'react-native-vector-icons/Ionicons';
import HeaderwTitle from '../../Components/HeaderwTitle';
import InvoiceComponent from '../../Components/InvoiceComponent';
import Plus from '../../Components/Plus';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import CompanyDropDown from '../../Components/CompanyDropDown';

const invoiceData = [
  {
    id: '1',
    number: 'INV0001',
    title: 'Density Project',
    date: '16/05/2025',
    amount: '$ 10.00',
    status: 'Paid',
    color: '#F8F3FF',
    badgeColor: ['#B8A1F5', '#AE94F4'],
  },
  {
    id: '2',
    number: 'INV0002',
    title: 'Construction side',
    date: '25/05/2025',
    amount: '$ 25.00',
    status: 'Unpaid',
    color: '#F1F8FF',
    badgeColor: ['#8EC7FC', '#8EC7FC'],
  },
  {
    id: '3',
    number: 'INV0003',
    title: 'Construction side',
    date: '02/05/2025',
    amount: 'Rs 25.00',
    status: 'Open',
    color: '#FFF5E7',
     badgeColor: ['#FA8B9F', '#FA8B9F'],
  },
  {
    id: '4',
    number: 'INV0004',
    title: 'Wireless Power Transfer',
    date: '11/04/2025',
    amount: '$ 2.00',
    status: 'Partially paid',
    color: '#F1F8FF',
     badgeColor: ['#90C9FC', '#90C9FC'],
  },
  {
    id: '5',
    number: 'INV0005',
    title: 'Bridge Construction',
    date: '27/03/2025',
    amount: '$ 11.00',
    status: 'Open',
    color: '#F8F3FF',
     badgeColor: ['#AE94F4', '#B7A0F5'],
  },
  {
    id: '6',
    number: 'INV0006',
    title: 'Smart City',
    date: '26/04/2025',
    amount: '$ 08.00',
    status: 'Paid',
    color: '#F1F8FF',
     badgeColor: ['#8EC7FC', '#8EC7FC'],
  },
];


const AllInvoices = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [project, setProject] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor:'#F2F2F2' }}>
    <View style={{ backgroundColor:'white', borderEndEndRadius:20, borderStartEndRadius:20 }}>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <FlatList
            data={invoiceData}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <InvoiceComponent
              onPress={()=>navigation.navigate('InvoiceDetails')}
                number={item.number}
                title={item.title}
                date={item.date}
                amount={item.amount}
                status={item.status}
                containerColor={item.color}
                badgeColor={item.badgeColor}
              />
            )}
          />
        </View>
      </View>

     
      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.sectionTitle}>Select Date</Text>

            <View style={styles.dateRow}>
              <View style={styles.dateInput}>
                 <View style={{flexDirection:'row', alignItems:'center',  marginBottom: 15, }}>
                <Image source={require('../../Asesst/Calender.png')} style={{
                  // width:20,
                  width:wp('5%'),
                  //  height:21,
                   height:hp('2.55%'),
                    marginRight:10}} />
                <Text style={styles.label}>From</Text>
                </View>
            
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowFromPicker(true)}
                >
                
                  
                  <Text style={styles.dateText}>
                    {fromDate.toLocaleDateString('en-GB')}
                  </Text>
                  <Image source={require('../../Asesst/Calender.png')} style={{
                    // width:15.5,
                    width:wp('3.9%'),
                    //  height:16,
                     height:hp('2%'),
                      }} />
                </TouchableOpacity>
                {showFromPicker && (
                  <DateTimePicker
                    value={fromDate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowFromPicker(Platform.OS === 'ios');
                      if (selectedDate) setFromDate(selectedDate);
                    }}
                  />
                )}
              </View>

              <View style={styles.dateInput}>
                <View style={{flexDirection:'row', alignItems:'center',marginBottom: 15, }}>
                <Image source={require('../../Asesst/Calender.png')} style={{
                  // width:20,
                  width:wp('5%'),
                  //  height:21,
                   height:hp('2.55%'),
                    marginRight:10, }} />
                <Text style={styles.label}>To</Text>
                </View>
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowToPicker(true)}
                >
                  <Text style={styles.dateText}>
                    {toDate.toLocaleDateString('en-GB')}
                  </Text>
                  <Image source={require('../../Asesst/Calender.png')} style={{
                    // width:15.5,
                    width:wp('3.9%'),
                    //  height:16,
                     height:hp('2%'),
                     }} />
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
            </View>
             <View style={{flexDirection:'row', alignItems:'center', marginVertical:15}}>
                <Image source={require('../../Asesst/Project.png')} style={{
                  // width:15,
                  width:wp('3.9%'),
                  //  height:20,
                   height:hp('2.55%'),
                    marginRight:10}} />
                <Text style={[styles.label1]}>Project</Text>
                </View>

            
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={project}
              onChangeText={setProject}
              placeholderTextColor={'#00000080'}

            />
             {/* <View style={{flexDirection:'row', alignItems:'center', marginVertical:15}}>
                <Image source={require('../../Asesst/company.png')} style={{
                  // width:15,
                  width:wp('5%'),
                  //  height:20,
                   height:hp('2.8%'),
                    marginRight:10}} />
                <Text style={[styles.label1]}>Company</Text>
                </View>

            
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={project}
              onChangeText={setProject}
              placeholderTextColor={'#00000080'}

            /> */}
            <CompanyDropDown/>

            <TouchableOpacity style={styles.createButton} onPress={() => {setModalVisible(false)
              navigation.navigate('InvoiceDetails')
            }}>
              <Text style={styles.createButtonText}>Create Invoice</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
     <View style={styles.pluscontainer} >
        <Plus onPress={() => setModalVisible(true)}/>
        
      </View>

    </View>
  );
};

export default AllInvoices;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('90%'),
    // height: 553,
    height: hp('68.5%'),
    backgroundColor: 'white',
    borderRadius: 20,
    // marginTop: 20,
    // marginBottom: 15,
    paddingHorizontal: 20,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 0.22,
    // shadowRadius: 2.22,
    // elevation: 1,
  },
  textContainer: {
    // marginTop: 20,
    // height:'98%',
    height:hp('67%'),
  },
  pluscontainer: {
    position: 'absolute',
    bottom: 15,
    right: 0,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000066',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    // width: '90%',
    width: wp('90%'),
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },
  sectionTitle: {
    // fontSize: 15,
    fontSize:hp('1.85%'),
    fontWeight: '600',
    marginBottom: 20,
    color:'black'
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: 15,
  },
  dateInput: {
    
    // width: '48%',
  },
  label: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    color: 'black',
    fontWeight:'500',
   
  },
  label1:{
    //  fontSize: 15,
     fontSize:hp('1.85%'),
    color: 'black',
    fontWeight:'600',
  },
  dateButton: {
    // width:120,
    width:wp('30.4%'),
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
    fontSize:hp('1.5%'),
    fontWeight:'400',
    color:'#00000080'
  },
  searchInput: {
    
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    paddingHorizontal:20,
    // fontSize:14,
    fontSize:hp('1.75%'),
    fontWeight:'400',
    color:'#00000080',

    
    // marginTop: 5,
  },
  createButton: {
    // width:179,
    // height: 46,

    // marginTop: 40,
    marginTop: hp('5%'),
    backgroundColor: '#32546E',
    paddingVertical: 13,
    // paddingHorizontal: 40,
    paddingHorizontal: wp('8%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    // fontSize: 16,
    fontSize: hp('1.98%'),
  },
});