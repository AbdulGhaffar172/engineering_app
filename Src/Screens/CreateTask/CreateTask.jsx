import { Image, StyleSheet, Text, TextInput, View, Modal, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import InputwTitle from '../../Components/InputTitle';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import CustomButton from '../../Components/CustomButton';
import HeaderwTitle from '../../Components/HeaderwTitle';
import CustomButton from '../../Components/CustomButton';
import InputwTitle from '../../Components/InputwTitle';
import LinearGradient from 'react-native-linear-gradient';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const CreateTask = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={{flex:1, padding:20, alignItems:'center' }}>
        <View style={{
          // width:'100%',
          width:wp('90%'),
        }}>
         <HeaderwTitle title={'Create New Task'} />
         </View>
         <View style={styles.container}>
          
            
              
                <InputwTitle  title={'Task Title'} placeholder={'Pipe installation'} icon={<Image source={require('../../Asesst/task1.png')} style={{
                  // width:20,
                   width:wp('5.3%'),
                  //  height:18,
                   height:hp('2.2%')
                   }} />} />
            
            <InputwTitle  title={'Task Type'} placeholder={'Installation'} icon={<Image source={require('../../Asesst/task2.png')} style={{
              // width:20,
              width:wp('5.3%'),
              //  height:19,
               height:hp('2.45%')
               }} />} />
            <View style={{flexDirection:'row',justifyContent:'space-between',
               width:wp('95%')}}>
              <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
            <MaterialCommunityIcons name="calendar-month-outline" size={20} color="black" style={{}}/>
            <Text style={styles.sectionTitle}>Task Date</Text>
          </View>
          <View style={[ styles.textInput,{flexDirection:'row', alignItems:'center',justifyContent:'space-between',
            //  width:'60%',
             width:wp('35%')
             }]}>
             <MaterialCommunityIcons name="calendar-month-outline" size={20} color="black" style={{}}/>
          <TextInput
            placeholder="02/02/2025"
            placeholderTextColor={'#00000080'}
            style={styles.textInput}
          
          />
          </View>
          </View>
          <View style={{
            // marginRight:60,
            marginRight: wp('22.5%'),
            marginLeft:wp('1%')

          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
            <MaterialCommunityIcons name="clock-outline" size={20} color="black" style={{}}/>
            <Text style={styles.sectionTitle}>Task Time </Text>
          </View>
          <View style={[ styles.textInput,{flexDirection:'row', alignItems:'center',
            // width:'60%',
             width:wp('25%')}]}>
             <MaterialCommunityIcons name="clock-outline" size={20} color="black" style={{}}/>
          <TextInput
            placeholder="12:00 am"
            placeholderTextColor={'#00000080'}
            style={styles.textInput}
          
          />
          </View>
          </View>
          </View>
            {/* <InputwTitle  title={'Task Date'} placeholder={'02/02/2025'} icon={<MaterialCommunityIcons name="calendar-month-outline" size={20} color="black" style={{alignSelf:'center'}}/>} /> */}
            <InputwTitle  title={'Assigned To'} placeholder={'John'} icon={<Image source={require('../../Asesst/task3.png')} style={{
              // width:20, 
              width:wp('5.3%'),
              // height:20,
              height:hp('2.57%')
              }} />} />
            {/* <TextInput multiline={true}  title={'Description'} placeholder={'Construction of a four-story commercial office building{ \n} with a total floor area of 15,000 square feet.{}including parking, HVAC, electrical, and landscaping.'}  style={styles.innercontainer}icon={} /> */}
            <View style={{ }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' , marginTop: 10 }}>
          <Image source={require('../../Asesst/task4.png')} style={{
            // width:14,
            width:wp('3.7%'),
            //  height:20,
             height:hp('2.54%')
             }} />
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <TextInput
            placeholder="Construction of a four-story commercial office building including parking, HVAC, electrical, and landscaping."
            placeholderTextColor={'#00000080'}
            style={styles.textArea}
            multiline={true}
          />
        </View>
       
            
         </View>
         <View style={styles.button}>
         <CustomButton  name={'Save'} onPress={() => { setModalVisible(true)}}/>
         </View>

           <Modal
                 visible={modalVisible}
                 animationType="slide"
                 transparent
                 onRequestClose={() => setModalVisible(false)}
               >
                 <View style={styles.modalWrapper3}>
                   <View style={styles.modalContent3}>
                    <Image source={require('../../Asesst/Congrates.png')} style={styles.img} />
                     <Text style={styles.modalTitle1}>You have successfully created a new project</Text>
                     <LinearGradient
                       colors={['#32546E', '#326E9C']}
                       start={{ x: 1, y: 0 }}
                       end={{ x: 1, y: 1 }}
                       style={styles.closeButton1}
                     >
                     <TouchableOpacity
                       // style={styles.closeButton}
                       onPress={() =>{ setModalVisible(false), navigation.goBack()}}
                     >
                       <Text style={styles.closeButtonText1}>Done</Text>
                       
                     </TouchableOpacity>
                     </LinearGradient>
                   </View>
                 </View>
               </Modal>
      
    </View>
  )
}

export default CreateTask

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:600,
        height:hp('74.3%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 10,
       paddingTop:10,
      //  paddingBottom:70,
        paddingHorizontal: 20,
        shadowColor: '#000',
        marginBottom:20,
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 1,

      },
      
      sectionTitle: {
        // fontSize: 14,
        fontSize:hp('1.75%'),
        fontWeight: '500',
        marginLeft: 10,
        color: 'black',
        fontFamily: 'Manrope',
      },
      textArea: {
        backgroundColor: '#F2F2F2',
        marginVertical: 10,
        paddingLeft: 10,
        // paddingLeft:20,
        borderRadius: 10,
        // height: 86,
        height:hp('10.5%'),
        textAlignVertical: 'top',
        color: 'black',
        fontFamily: 'Manrope',
      },
      textInput: {
        backgroundColor: '#F2F2F2',
        marginVertical: 10,
        paddingRight: 5,
        paddingLeft:10,
        borderRadius: 10,
        // width: '100%',
        width:wp('27%'),
        height: 48,
    //   marginLeft:10,
        color: 'black',
      },
      button:{
        marginTop:10
      },
      modalWrapper3: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  modalContent3: {
    // width: '90%',
    width: wp('90%'),
    // height: 280,
    height: hp('35%'),  
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    justifyContent:'center',
    alignItems: 'center',
    
  },
  img:{
    // width: 80,
    width: wp('21.5%'),
    // height: 80,
    height: hp('9.9%'),
    resizeMode: 'contain',
    marginBottom: 30,
  },
   modalTitle1: {
    width:wp('90%'),
    textAlign:'center',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '500',
    color: '#000',
    marginBottom: 20,
    fontFamily: 'Manrope',
  },
  closeButton1: {
    flexDirection: 'row',
    backgroundColor: '#32546E',
    // width:140,
    width: wp('36%'),
    // height:40,
    height: hp('4.9%'),
    borderRadius: 18,
    // paddingVertical: 10,
    // paddingHorizontal: 30,
    alignItems:'center',
    justifyContent: 'center',
  },
   closeButtonText1: {

    color: '#fff',
    fontWeight: '700',
    // marginRight: 5,
    // fontSize:24,
    fontSize: hp('2.98%'),
    fontFamily: 'Manrope',
    textAlign:'center'
  },

})