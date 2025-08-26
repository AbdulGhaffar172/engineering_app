import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Modal, Pressable, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import HeaderwTitle from '../../../Components/HeaderwTitle';
import StartButton from '../../../Components/StartButton';
import Icon from 'react-native-vector-icons/Feather';import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Plus from '../../../Components/Plus';

const UserTaskDetails = ({navigation, route}) => {
  const { item } = route.params || {};

  const [chatModalVisible, setChatModalVisible] = useState(false);
  const [taskModalVisible, setTaskModalVisible] = useState(false);
  const [showDateTimeModal, setShowDateTimeModal] = useState(false);
   const [newMessage, setNewMessage] = useState('');
    const [showInput, setShowInput] = useState(false);


 const [chatMessages, setChatMessages] = useState([
     {
       id: 1,
       name: 'Jack',
       time: '02:00 pm',
       msg: 'The Point which I mentoined, could you please do it?',
     },
     {
       id: 2,
       name: 'Teddy',
       time: '03:40 pm',
       msg: 'Yes Of Course',
     },
     {
       id: 3,
       name: 'Jack',
       time: '03:40 pm',
       msg: 'Can You Please Do it Now?',
     },
     {
       id: 4,
       name: 'Leo',
       time: '04:00 pm',
       msg: 'okay',
     },
   ]);
  const handleAddMessage = () => {
    if (!newMessage.trim()) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [
      ...prev,
      {
        id: prev.length + 1,
        name: 'You',
        time: time,
        msg: newMessage.trim(),
      },
    ]);
    setNewMessage('');
    setShowInput(false);
  };

  return (
    <View style={styles.screenContainer}>
      <HeaderwTitle title={'Task Details'} />
      <ScrollView contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.innercontainer}>
            <View style={styles.datecontainer}>
              <MaterialCommunityIcons name="calendar-month-outline" size={12} color="black" />
              <Text style={styles.datetext}>Due: 02/02/2025</Text>
            </View>
            <TouchableOpacity style={styles.commentsconatiner} onPress={() => setChatModalVisible(true)}>
              <Ionicons name="chatbox-ellipses-outline" size={12} color="white" />
              <Text style={styles.commenttext}>Comments</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.titleAndImageContainer}>
            <Text style={styles.title}>{item?.title}</Text>
            <Image source={require('../../../Asesst/boy.png')} style={styles.img} />
          </View>

          {/* <View style={styles.progressBarContainer}>
            <View style={styles.loadingbar}>
              <View style={styles.innerloadingbar}></View>
            </View>
            <Text style={styles.percentagetext}>80%</Text>
          </View> */}

          <Text style={styles.description}>Description</Text>
          <Text style={styles.descriptiontext}>
            The process of examining welded joints to ensure they meet quality and safety standards.
          </Text>

          <View style={styles.titlecontainer}>
            <Text style={styles.title1}>Task Manager</Text>
            <View style={styles.imgcontainer}>
              <Image source={require('../../../Asesst/boy.png')} style={styles.img} />
              <Text style={styles.nametext}>Hinata Louvie</Text>
            </View>
          </View>

          <View style={styles.locationcontainer}>
            <Text style={styles.location}>Location</Text>
            <View style={styles.rightcontainer}>
              <Text style={styles.addresstext}>
                221B Baker Street, London NW1 6XE,{'\n'}United Kingdom
              </Text>
              <TouchableOpacity >
                {/* <Text style={styles.buttontext}>Open map</Text> */}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.secondcontainer}>
          <View style={styles.titlecontainer}>
            <Text style={styles.subtitle}>Notes</Text>
            <View style={styles.dotcontainer}>
              <Entypo name="dots-three-vertical" size={13} color="black" />
            </View>
          </View>

          <View style={styles.insidecontainer}>
            <View style={styles.textcontainer}>
              <Text style={styles.text}>Moodboarding and Inspiration {'\n'}Gathering</Text>
              <Image source={require('../../../Asesst/boy.png')} style={styles.imge} />
            </View>
            <View style={styles.noteFooter}>
              <View style={styles.noteChatAndTaskContainer}>
                <TouchableOpacity style={styles.noteChatIcon} onPress={() => setChatModalVisible(true)}>
                  <Ionicons name="chatbox-ellipses-outline" size={12} color="black" />
                </TouchableOpacity>
                <Text style={styles.text1}>3</Text>
                <Text style={styles.text2}>Field Task</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.thirdcontainer}>
          <View style={styles.titlecontainer}>
            <Text style={styles.subtitle}>Attachment</Text>
          </View>

          <View style={styles.attachmentcontainer}>
            <View style={styles.leftconatiner}>
              <Image source={require('../../../Asesst/pdf.png')} style={styles.pdfimage} />
              <View>
                <Text style={styles.pdfname}>Majid Raffique.pdf</Text>
                <Text style={styles.pdfdate}>Added 8 Jan 2025</Text>
              </View>
            </View>
            <Entypo name="dots-three-vertical" size={20} color="black" />
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} 
        onPress={() => setTaskModalVisible(true)}
        // onPress ={() => navigation.navigate('UserProctorGraphReport')}
        // onPress ={() => navigation.navigate('UserProctorTestReport')}

        >
          <Text style={styles.buttontext}>Start Task</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Chat Modal */}
      {/* <Modal
        visible={chatModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setChatModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setChatModalVisible(false)}>
          <Pressable style={styles.modalBox} onPress={(event) => event.stopPropagation()}>
            <TouchableOpacity style={styles.closeIcon} onPress={() => setChatModalVisible(false)}>
              <Entypo name="cross" size={15} color="black" />
            </TouchableOpacity>
            <ScrollView showsVerticalScrollIndicator={false}>
              {chatMessages.map(item => (
                <View key={item.id} style={styles.messageBox}>
                  <Text style={styles.messageText}>{item.msg}</Text>
                  <View style={styles.messageFooter}>
                    <View style={styles.messageSenderContainer}>
                      <Image source={require('../../../Asesst/boy.png')} style={styles.messageSenderImage} />
                      <Text style={styles.messageSender}>{item.name}</Text>
                    </View>
                    <Text style={styles.messageTime}>{item.time}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal> */}

      {/* Task Start Modal */}
      <Modal
        visible={taskModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setTaskModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay1} onPress={() => setTaskModalVisible(false)}>
          <Pressable style={styles.imageModalBox} onPress={(event) => event.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.recordText}>Record Time</Text>
              <TouchableOpacity style={styles.closeIcon} onPress={() => setTaskModalVisible(false)}>
                <Entypo name="cross" size={14} color="black" />
              </TouchableOpacity>
            </View>
            <StartButton 
  title={'Start Now'} 
  onPress={() => { 
    setTaskModalVisible(false); 
    if (item?.title === 'field Desity Report' || item?.title === 'Field Density Report') {
      navigation.navigate('UserReport');
    } else if (item?.title === 'Sample Collection') {
      navigation.navigate('UserProctorTestReport');
    } else {
      navigation.navigate('UserReport');
    }
  }} 
/>

            <StartButton title={'Add Manual Time'} onPress={() => { setTaskModalVisible(false); setShowDateTimeModal(true); }} />
          </Pressable>
        </Pressable>
      </Modal>

      {/* Date/Time Modal */}
      <Modal
        visible={showDateTimeModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDateTimeModal(false)}
      >
        <Pressable style={styles.modalOverlay2} onPress={() => setShowDateTimeModal(false)}>
          <Pressable style={styles.modalContainer2} onPress={(event) => event.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modaltext}>Set Date/Time</Text>
              <TouchableOpacity style={styles.closeIcon1} onPress={() => setShowDateTimeModal(false)}>
                <Entypo name="cross" size={14} color="black" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputRowHeader}>
              <Icon name="calendar" color="black" size={20} style={styles.icon} />
              <Text style={styles.modaltext1}>Set Date:</Text>
            </View>
            <View style={styles.inputRow}>
              <TextInput placeholder="DD" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <Text style={styles.inputSeparator}>/</Text>
              <TextInput placeholder="MM" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <Text style={styles.inputSeparator}>/</Text>
              <TextInput placeholder="YYYY" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={4} />
            </View>

            <View style={styles.inputRowHeader}>
              <Icon name="clock" color="black" size={20} style={styles.icon} />
              <Text style={styles.modaltext1}>Set Time:</Text>
            </View>
            <View style={styles.inputRow}>
              <TextInput placeholder="05" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <Text style={styles.inputSeparator}>:</Text>
              <TextInput placeholder="00" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <TextInput placeholder="AM" placeholderTextColor={'black'} style={styles.input} />
            </View>

            <View style={styles.inputRowHeader}>
              <Icon name="clock" color="black" size={20} style={styles.icon} />
              <Text style={styles.modaltext1}>End Time:</Text>
            </View>
            <View style={styles.inputRow}>
              <TextInput placeholder="05" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <Text style={styles.inputSeparator}>:</Text>
              <TextInput placeholder="00" placeholderTextColor={'black'} style={styles.input} keyboardType="numeric" maxLength={2} />
              <TextInput placeholder="PM" placeholderTextColor={'black'} style={styles.input} />
            </View>

            <View style={styles.modalButtons}>
              <Pressable style={styles.cancelButton} onPress={() => {setShowDateTimeModal(false); navigation.navigate('UserReport');}}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.saveButton} onPress={() => {setShowDateTimeModal(false); navigation.navigate('UserReport');}}>
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
       {chatModalVisible && (
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <TouchableOpacity style={styles.closeIcon} onPress={() => setChatModalVisible(false)}>
                    <Entypo name="cross" size={15} color="black" />
                  </TouchableOpacity>
      
                  <ScrollView showsVerticalScrollIndicator={false}>
                    {chatMessages.map(item => (
                      <View key={item.id} style={styles.messageBox}>
                        <Text style={styles.messageText}>{item.msg}</Text>
                        <View style={styles.messageFooter}>
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={require('../../../Asesst/boy.png')} style={{ width: 10, height: 10, marginRight: 5 }} />
                            <Text style={styles.messageSender}>{item.name}</Text>
                          </View>
                          <Text style={styles.messageTime}>{item.time}</Text>
                        </View>
                      </View>
                    ))}
                  </ScrollView>
      
                  {showInput ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                      <TextInput
                        value={newMessage}
                        onChangeText={setNewMessage}
                        placeholder="Type a message"
                        style={{
                          flex: 1,
                          backgroundColor: '#fff',
                          borderRadius: 10,
                          padding: 10,
                          borderWidth: 1,
                          borderColor: '#ccc',
                          color:'black'
                        }}
                      />
                      <TouchableOpacity onPress={handleAddMessage} style={{ marginLeft: 10, backgroundColor: '#7CAABB', padding: 10, borderRadius: 10 }}>
                        <Text style={{ color: 'white' }}>Send</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={{ alignSelf: 'flex-end' }}>
                      {/* <TouchableOpacity onPress={() => setShowInput(true)}> */}
                        <Plus onPress={() => setShowInput(true)}/>
                          
                      {/* </TouchableOpacity> */}
                    </View>
                  )}
                </View>
              </View>
            )}
    </View>
  );
};

export default UserTaskDetails;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    padding: 20,
  },
  scrollViewContent: {
    paddingBottom: 30,
  },
  container: {
       // width: '100%',
            width: wp('90%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 5,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 1,
  },
  innercontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  datecontainer: {
     // width: '35%',
            width: wp('28.5%'),
            // height: 20,
            height:hp('2.5%'),
    backgroundColor: '#F2F2F2',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 8,
    paddingHorizontal: 7,
  },
  datetext: {
     // fontSize:10,
            fontSize:hp('1.25%'),
    fontWeight: '500',
    marginLeft: 5,
    color: 'black',
    fontFamily: 'Manrope',
  },
  commenttext: {
    // fontSize:10,
            fontSize:hp('1.25%'),
    fontWeight: '500',
    color: 'white',
    fontFamily: 'Manrope',
  },
  commentsconatiner: {
    // width: '30%',
            width: wp('23%'),
            // height: 20,
            height:hp('2.5%'),
    backgroundColor: '#7CAABB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  img: {
    // width: 26,
            width: hp('3.2%'),
            // height: 26,
            height: hp('3.2%'),
    resizeMode: 'contain',
  },
  titleAndImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  title: {
   // fontSize:14,
            fontSize:hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    marginVertical: 10,
    fontFamily: 'Manrope',
  },
  title1: {
    // fontSize: 12,
    fontSize:hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginVertical: 10,
    fontFamily: 'Manrope',
  },
  progressBarContainer: {
    width:wp('78%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignItems: 'center',
  },
  loadingbar: {
    // width: '80%',
            width: wp('64%'),
            // height: 6,
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
  },
  innerloadingbar: {
    // width: '70%',
            width: wp('50%'),
            // height: 6,
             height:hp('0.8%'),
    backgroundColor: '#32546E',
    borderRadius: 20,
  },
  percentagetext: {
    // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    marginLeft: 5,
    color: 'black',
    fontFamily: 'Manrope',
  },
  description: {
    // fontSize:12,
            fontSize:hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginTop: 15,
    fontFamily: 'Manrope',
  },
  descriptiontext: {
     // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginTop: 5,
    fontFamily: 'Manrope',
  },
  titlecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  imgcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nametext: {
     // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 7,
    fontFamily: 'Manrope',
  },
  locationcontainer: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 20,
  },
  location: {
    // fontSize:12,
            fontSize:hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  rightcontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 30,
  },
  addresstext: {
    // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginRight: 10,
    fontFamily: 'Manrope',
  },
  button: {
  // width: 56,
            width: wp('14.4%'),
            // height: 20,
            height:hp('2.5%'),
    backgroundColor: '#7CAABB',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButton: {
    marginTop: 10,
    // width: '30%',
    width: wp('27%'),
    // height: 30,
    height:hp('3.7%'),
    backgroundColor: '#1e3d58',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  buttontext: {
    // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '500',
    color: 'white',
    fontFamily: 'Manrope',
  },
  secondcontainer: {
 // width: '100%',
            width: wp('90%'),
            // height:256,
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 5,
    marginBottom: 5,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 1,
  },
  insidecontainer: {
  //  width:'100%',
     width:wp('80%'),
    //  height:80,
    //  height:hp('9.9%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    marginTop: 10,
    padding: 15,
  },
  subtitle: {
     // fontSize:16,
            fontSize:hp('1.98%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  dotcontainer: {
     // width:20,
            width: wp('5%'),
            // height:20,
            height:hp('2.5%'),
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  textcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 10,
    fontFamily: 'Manrope',
  },
  text1: {
    // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 8,
    fontFamily: 'Manrope',
  },
  text2: {
     // fontSize: 10,
            fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 30,
    fontFamily: 'Manrope',
  },
  imge: {
    // width: 26,
    width: hp('3.2%'),
    // height: 26,
    height: hp('3.2%'),
    resizeMode: 'contain',
    marginBottom: 12,
  },
  noteFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // width: '100%',
    width: wp('90%'),
  },
  noteChatAndTaskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noteChatIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thirdcontainer: {
    // width: '100%',
            width: wp('90%'),
            // height:140,
            height:hp('17.4%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 5,
    marginBottom: 5,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 1,
  },
  leftconatiner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pdfimage: {
    // width: 23,
            width: wp('5%'),
            // height: 30,
            height:hp('4%'),
    resizeMode: 'contain',
  },
  pdfname: {
    // fontSize: 12,
    fontSize:hp('1.5%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  pdfdate: {
    // fontSize: 8,
    fontSize:hp('1.1%'),
    fontWeight: '400',
    color: '#00000080',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  attachmentcontainer: {
    // width:'100%',
    width:wp('80%'),
    // height:60,
    height:hp('7.5%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    padding: 20,
  },
  modalOverlay: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingVertical: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 10,
  },
  modalBox: {
    // width: '100%', 
    width: wp('90%'),         
    // height: 404,
    height:hp('50%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    padding: 20,
    paddingTop: 20,
    elevation: 3,
  },
  closeIcon: {
    backgroundColor: '#F2F2F2',
    // width: 20,
    width: wp('5%'),
    // height: 20,
    height:hp('2.5%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end', // Aligns the close icon to the right
  },
  messageBox: {
    backgroundColor: 'white',
    borderRadius: 20,
      // width: '80%',
    width: wp('64%'),
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 4,
    marginTop: 10,
    marginBottom: 10,
  },
  messageText: {
  // lineHeight: 20,
    lineHeight: hp('2.5%'),
    // fontSize: 10,
    fontSize:hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginBottom: 7,
    fontFamily: 'Manrope',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  messageSenderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageSenderImage: {
    // width: 10,
    width: wp('2.6%'),
    // height: 10,
    height:hp('1.2%'),
    marginRight: 5,
  },
  messageSender: {
    // fontSize: 8,
    fontSize:hp('1.1%'),
    fontWeight: '500',
    color: 'black',
    marginLeft: 5,
    fontFamily: 'Manrope',
  },
  messageTime: {
    // fontSize: 8,
      fontSize:hp('1.1%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  modalOverlay1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 10,
  },
  imageModalBox: {
    // width: '100%',
    width: wp('90%'),
    // height: 185,
    height:hp('23%'),
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    // width: '100%',
    width: wp('80%'),
  },
  
  recordText: {
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  modalOverlay2: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingVertical: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 10,
  },
  modalContainer2: {
    // width: '100%',
    width: wp('90%'),
    // height: 404,
    height:hp('50%'),
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    paddingTop: 20,
    elevation: 3,
  },
  modaltext: {
    // fontSize: 14,
    fontSize  :hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  modaltext1: {
    marginLeft: 10,
    // fontSize: 15,
    fontSize:hp('1.8%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  closeIcon1: {
    backgroundColor: '#F2F2F2',
    // width: 20,
    width: wp('5%'),
    // height: 20,
    height:hp('2.5%'),
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputRowHeader: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
  },
  inputRow: {
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
    gap: 10,
  },
  input: {
    // borderWidth: 1,
    // borderColor: '#ddd',

     // width: 50,
    width: wp('13%'),
    // height:50,
    height:hp('6.15%'),
    padding: 8,
    borderRadius: 8,
    textAlign: 'center',
    backgroundColor: '#F2F2F2', // Changed to white for better visibility
    color: 'black',
  },
  inputSeparator: {
    color: 'black',
    fontWeight: 'bold',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: '#1e3d58',
    padding: 10,
    borderRadius: 8,
    // width: 130,
   width:wp('33%'),
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#1e3d58',
    padding: 10,
    borderRadius: 8,
     // width: 130,
   width:wp('33%'),
    alignItems: 'center',
  },
  buttonText: {
     // fontSize: 16,
    fontSize: hp('1.98%'),
    color: '#fff',
    fontFamily: 'Manrope',
  },
});