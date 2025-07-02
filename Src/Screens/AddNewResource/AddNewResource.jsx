import { StyleSheet, Text, View, Image, TextInput, Modal, TouchableOpacity } from 'react-native'
import React, {useState} from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import InputwTitle from '../../Components/InputwTitle'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Button from '../../Components/Button';
import LinearGradient from 'react-native-linear-gradient';
const AddNewResource = ({navigation}) => {
    const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={{flex:1, paddingHorizontal:20, paddingTop:20}}>
      <HeaderwTitle title="Add New Resource" />
      <View style={{ marginTop:20, backgroundColor:'white', borderRadius:20, paddingHorizontal:20, paddingBottom:10}}>
        <InputwTitle title="Resource Name" placeholder="John Doe" icon={<Image source={require('../../Asesst/Client.png')} style={styles.image} />} />
         <InputwTitle title="E-mail" placeholder="abc@gmail.com" icon={<Image source={require('../../Asesst/Email.png')} style={styles.img1} />} />
          <InputwTitle title="Contact Number" placeholder="+92123456789" icon={<Image source={require('../../Asesst/Phone.png')} style={styles.img2} />} />
           <InputwTitle title="Emergency Number" placeholder="1122" icon={<Image source={require('../../Asesst/Emergency.png')} style={styles.image} />} />
            <InputwTitle title="Role" placeholder="Architect" icon={<Image source={require('../../Asesst/role.png')} style={styles.img2} />} />
             <View style={{  }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={require('../../Asesst/Description.png')} style={{
                          // width:14,
                          width:wp('3.7%'),
                          //  height:20,
                           height:hp('2.54%'),
                            marginRight:10}} />
                        <Text style={styles.sectionTitle1}>Description</Text>
                      </View>
                      <TextInput
                        placeholder="Construction of a four-story commercial office building including parking, HVAC, electrical, and landscaping."
                        placeholderTextColor={'#00000080'}
                        style={styles.textArea}
                        multiline={true}
                      />
                    </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Save" onPress={() => setModalVisible(true)} />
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

export default AddNewResource

const styles = StyleSheet.create({
    image:{
        // width:20,
        // height:20,
        width: wp ('5.5%'),
        height: hp ('2.6%'),
    },
    img1:{
        // width:20,
        // height:15,
        width: wp ('5.5%'),
        height: hp ('1.95%'),
    },
    img2:{
        // width:15,
        // height:20,
        width: wp ('4.2%'),
        height: hp ('2.6%'),
    },
     sectionTitle1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    // marginLeft: 5,
    marginVertical: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  textArea: {
    backgroundColor: '#F2F2F2',
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
    // height: 100,
    height: hp('10.54%'),
    textAlignVertical: 'top',
    color: 'black',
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
  buttonContainer: {
    // width: 146, 
    width: wp('39%'),
    alignSelf:'center', 
    // height:46,
    height: hp('20%'),
},
    
})