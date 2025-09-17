import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, TextInput, Modal, Alert, Platform } from 'react-native';
import React, { useEffect, useState } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import HeaderwTitle from '../../Components/HeaderwTitle';
import Plus from '../../Components/Plus';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
import { WebView } from 'react-native-webview';

const TaskDetails = ({route}) => {
  const {task} = route.params;
  useEffect(()=>{
    console.warn('Tasks', task);
  })
  const [chatModalVisible, setChatModalVisible] = useState(false);

      const [selectedAddress, setSelectedAddress] = useState('');
       const [mapModalVisible, setMapModalVisible] = useState(false);
       const [selectedCoords, setSelectedCoords] = useState(null);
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
  const [newMessage, setNewMessage] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [attachmentModalVisible, setAttachmentModalVisible] = useState(false);

  const [attachments, setAttachments] = useState([
  // {
  //   uri: '',
  //   name: 'Majid Raffique.pdf',
  //   date: 'Added 8 Jan 2025',
  //   icon: require('../../Asesst/pdf.png'),
  // },
]);

 const [subtaskAttachments, setSubtaskAttachments] = useState([
    { id: 1, name: 'Welding Blueprint.pdf' },
    { id: 2, name: 'Safety Guidelines.docx' },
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
      files: [{ uri: file.uri, fileName: fileName }],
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
 const getAddressFromCoords = async (lat, lng) => {
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`, {
  headers: {
    'User-Agent': 'Engineering_App/1.0 (abdulghaffar3230@gmail.com)',
  },
});

    const data = await response.json();

    if (data && data.display_name) {
      setSelectedAddress(data.display_name);
    } else {
      setSelectedAddress('Address not found');
    }
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
    setSelectedAddress('Error fetching address');
  }
};


  const handleMapMessage = (event) => {
  const { lat, lng } = JSON.parse(event.nativeEvent.data);
  setSelectedCoords({ lat, lng });
  getAddressFromCoords(lat, lng);  // Fetch the address
  setMapModalVisible(false);
};


 const mapHTML = `
  <!DOCTYPE html>
  <html>
    <head>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        html, body, #map { height: 100%; margin: 0; padding: 0; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        let map;
        let marker;

        function initializeMap(lat, lng) {
          map = L.map('map').setView([lat, lng], 15);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
          
          marker = L.marker([lat, lng]).addTo(map);
          
          map.on('click', function(e) {
            if (marker) map.removeLayer(marker);
            marker = L.marker(e.latlng).addTo(map);
            window.ReactNativeWebView.postMessage(JSON.stringify(e.latlng));
          });
        }

        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            function(position) {
              initializeMap(position.coords.latitude, position.coords.longitude);
            },
            function(error) {
              console.warn('Geolocation error:', error);
              // fallback to default location if geolocation fails
              initializeMap(51.5074, -0.1278); // London
            }
          );
        } else {
          // Geolocation not supported
          initializeMap(51.5074, -0.1278); // fallback
        }
      </script>
    </body>
  </html>
`;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={'Task Details'} />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.innercontainer}>
            <View style={styles.datecontainer}>
              <MaterialCommunityIcons name="calendar-month-outline" size={12} color="black" />
              <Text style={styles.datetext}>Due:{task.assigned_date || "Not provided"}</Text>
            </View>
            <TouchableOpacity style={styles.commentsconatiner} onPress={() => setChatModalVisible(true)}>
              <Ionicons name="chatbox-ellipses-outline" size={12} color="white" />
              <Text style={styles.commenttext}>Comments</Text>
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={styles.title}>{task.title || "Not provided"}</Text>
            <Image source={{uri:task.resource.image_url || "Not provided"}} style={styles.img} />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, alignItems: 'center' }}>
            <View style={styles.loadingbar}>
              <View style={styles.innerloadingbar}></View>
            </View>
            <Text style={styles.percentagetext}>80%</Text>
          </View>

          <Text style={styles.description}>Description</Text>
          <Text style={styles.descriptiontext}>
          {task.description || "Not provided"}
          </Text>

          <View style={styles.titlecontainer}>
            <Text style={styles.title}>Task Manager</Text>
            <View style={styles.imgcontainer}>
             <Image
  source={
    task?.manager?.image_url
      ? { uri: task.manager.image_url }
      : require("../../Asesst/boy.png") 
  }
  style={styles.img}
/>
              <Text style={styles.nametext}>{task?.manager?.name || "Not provided"}</Text>
            </View>
          </View>

          <View style={styles.locationcontainer}>
            <Text style={styles.location}>Location</Text>
            <View style={styles.rightcontainer}>
  <View>
    {selectedAddress ? (
      <>
        <Text style={styles.addresstext}>{selectedAddress}</Text>
        <Text style={[styles.addresstext, { color: 'gray', fontSize: 12 }]}>
          (Original: {task.project.address || "Not provided"})
        </Text>
      </>
    ) : (
      <Text style={styles.addresstext}>{task.project.address || "Not provided"}</Text>
    )}
  </View>

  <TouchableOpacity
    style={styles.button}
    onPress={() => setMapModalVisible(true)}
  >
    <Text style={styles.buttontext}>Open map</Text>
  </TouchableOpacity>
</View>
          </View>
        </View>

        <View style={styles.secondcontainer}>
          <View style={styles.titlecontainer}>
            <Text style={styles.subtitle}>Subtasks</Text>
            <View style={styles.dotcontainer}>
              <Entypo name="dots-three-vertical" size={13} color="black" />
            </View>
          </View>

          {[1, 2].map((_, index) => (
            <View key={index} style={styles.insidecontainer}>
              <View style={styles.textcontainer}>
                <Text style={styles.text}>Moodboarding and Inspiration {'\n'}Gathering</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
  style={{ flexDirection: 'row', alignItems: 'center' }}
  onPress={() => setAttachmentModalVisible(true)}
>
  <Image source={require('../../Asesst/attachment.png')} style={styles.image} />
  <Text style={styles.text1}>{subtaskAttachments.length}</Text>
</TouchableOpacity>

                  <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 30 }}>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => setChatModalVisible(true)}>
                      <Ionicons name="chatbox-ellipses-outline" size={12} color="black" />
                    </TouchableOpacity>
                    <Text style={styles.text1}>3</Text>
                  </View>
                </View>
              </View>
              <Image source={require('../../Asesst/boy.png')} style={styles.imge} />
              <Image source={require('../../Asesst/boy.png')} style={styles.imges} />
            </View>
          ))}
        </View>

        <View style={styles.thirdcontainer}>
  <View style={styles.titlecontainer}>
    <Text style={styles.subtitle}>Attachment</Text>
    <TouchableOpacity onPress={pickDocument}>
      <Feather name="plus" size={16} color="black" />
    </TouchableOpacity>
  </View>
{task.documents && task.documents.length > 0 ? (
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {task.documents.map((doc, index) => {
      // Use name if available, otherwise extract from URL
      const fileName = doc.name
        ? doc.name
        : doc.url
        ? doc.url.split("/").pop()
        : "Unknown File";

      return (
        <View key={doc.id || index} style={[styles.attachmentcontainer, { marginRight: 10 }]}>
          <View style={styles.leftconatiner}>
            <Image
              source={
                fileName.toLowerCase().endsWith(".pdf")
                  ? require("../../Asesst/pdf.png")
                  : require("../../Asesst/Report2.png")
              }
              style={styles.pdfimage}
            />
            <View>
              <Text style={styles.pdfname} numberOfLines={1} ellipsizeMode="tail">
                {fileName || "Not provided"}
              </Text>
              <Text style={styles.pdfdate}>
                Added {doc.date || new Date().toLocaleDateString()}
              </Text>
            </View>
          </View>
          <Entypo name="dots-three-vertical" size={19} color="black" />
        </View>
      );
    })}
    {/* Also show locally added attachments */}
    {attachments.map((doc, index) => (
      <View key={`local-${index}`} style={[styles.attachmentcontainer, { marginRight: 10 }]}>
        <View style={styles.leftconatiner}>
          <Image source={doc.icon} style={styles.pdfimage} />
          <View>
            <Text style={styles.pdfname} numberOfLines={1} ellipsizeMode="tail">
              {doc.name || "Not provided"}
            </Text>
            <Text style={styles.pdfdate}>{doc.date || "Not provided"}</Text>
          </View>
        </View>
        <Entypo name="dots-three-vertical" size={19} color="black" />
      </View>
    ))}
  </ScrollView>
) : attachments.length > 0 ? (
  // Only local attachments if no backend docs
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {attachments.map((doc, index) => (
      <View key={`local-${index}`} style={[styles.attachmentcontainer, { marginRight: 10 }]}>
        <View style={styles.leftconatiner}>
          <Image source={doc.icon} style={styles.pdfimage} />
          <View>
            <Text style={styles.pdfname} numberOfLines={1} ellipsizeMode="tail">
              {doc.name || "Not provided"}
            </Text>
            <Text style={styles.pdfdate}>{doc.date || "Not provided"}</Text>
          </View>
        </View>
        <Entypo name="dots-three-vertical" size={19} color="black" />
      </View>
    ))}
  </ScrollView>
) : (
  <Text style={{ color: "gray", marginTop: 10, textAlign: "center" }}>
    No attachments yet
  </Text>
)}

</View>

      </ScrollView>
           <Modal visible={attachmentModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay1}>
          <View style={styles.attachmentModalBox}>
            <TouchableOpacity style={styles.closeIcon} onPress={() => setAttachmentModalVisible(false)}>
              <Entypo name="cross" size={18} color="black" />
            </TouchableOpacity>
            <Text style={styles.modalHeader}>Subtask Attachments</Text>
            {subtaskAttachments.map(item => (
              <View key={item.id} style={styles.attachmentItem}>
                <Image source={require('../../Asesst/pdf.png')} style={styles.pdfimage} />
                <Text style={{ color: 'black' }}>{item.name}</Text>
              </View>
            ))}
          </View>
        </View>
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
                      <Image source={require('../../Asesst/boy.png')} style={{ width: 10, height: 10, marginRight: 5 }} />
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
         <Modal visible={mapModalVisible} animationType="slide">
              <View style={{ flex: 1 }}>
                <WebView
                  originWhitelist={['*']}
                  source={{ html: mapHTML }}
                  onMessage={handleMapMessage}
                  javaScriptEnabled
                  style={{ flex: 1 }}
                />
                <TouchableOpacity style={styles.closeButton1} onPress={() => setMapModalVisible(false)}>
                  <Text style={styles.closeText}>Close Map</Text>
                </TouchableOpacity>
              </View>
            </Modal>
    </View>
  );
};
export default TaskDetails;


const styles = StyleSheet.create({
    container: {
            // width: '100%',
            width: wp('90%'),
            paddingBottom: 30,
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
          innercontainer:{
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
          },

          datecontainer:{
            // width: '35%',
            width: wp('28.5%'),
            // height: 20,
            height:hp('2.5%'),
            backgroundColor:'#F2F2F2',
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
            marginBottom:10,
            borderRadius:20,
            paddingHorizontal:10,
          },
          datetext:{
            // fontSize:10,
            fontSize:hp('1.25%'),
            fontWeight:'500',
            fontFamily: 'Manrope',
            color:'black'
          },
          commenttext:{
            // fontSize:10,
            fontSize:hp('1.25%'),
            fontWeight:'500',
            color:'white',
            fontFamily: 'Manrope',
          },
          commentsconatiner:{
            // width: '30%',
            width: wp('23%'),
            // height: 20,
            height:hp('2.5%'),
            backgroundColor:'#7CAABB',
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
            marginBottom:10,
            paddingHorizontal:10,
            borderRadius:20
          },
          img: {
            // width: 26,
            width: hp('3.2%'),
            // height: 26,
            height: hp('3.2%'),
            resizeMode: 'contain',
          },
          title:{
            // fontSize:14,
            fontSize:hp('1.75%'),
            fontWeight:'500',
            color:'black',
            marginVertical:10,
            fontFamily: 'Manrope',
          },
          loadingbar:{
            // width: '80%',
            width: wp('64%'),
            // height: 6,
            height:hp('0.8%'),
            backgroundColor: '#F2F2F2',
            borderRadius: 20,
          },
          innerloadingbar:{
            // width: '70%',
            width: wp('50%'),
            // height: 6,
             height:hp('0.8%'),
            backgroundColor: '#32546E',
            borderRadius: 20,
            
          },
          percentagetext:{
            // fontSize: 10,
            fontSize:hp('1.25%'),
            fontWeight: '400',
            marginLeft: 5,
            color: 'black',
            fontFamily: 'Manrope',
            // marginTop: -5
          },
          description:{
            // fontSize:12,
            fontSize:hp('1.5%'),
            fontWeight:'500',
            color:'black',
            marginTop:10,
            fontFamily: 'Manrope',
          },
          descriptiontext:{
            // fontSize:10,
            fontSize:hp('1.25%'),
            fontWeight:'400',
            color:'black',
            marginTop:5,
            fontFamily: 'Manrope',
          },
          titlecontainer:{
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'space-between',
            marginVertical:10,
          },
          imgcontainer:{
            flexDirection:'row',
            alignItems:'center'
          },
          nametext:{
            // fontSize:12,
            fontSize:hp('1.5%'),
            fontWeight:'500',
            color:'black',
            marginLeft:10,
            fontFamily: 'Manrope',
          },
          locationcontainer:{
            marginTop:10,
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'space-between',
            
          },
          location:{
            // fontSize:12,
            fontSize:hp('1.5%'),
            fontWeight:'500',
            color:'black',
            fontFamily: 'Manrope',
          },
          rightcontainer:{
            flexDirection:'row',
            justifyContent:'center',
            alignItems:'center',
            // marginLeft:30

          },
          addresstext:{
            width: wp('46%'),
            fontSize:hp('1.25%'),
            fontWeight:'400',
            color:'black',
            marginRight:10,
            fontFamily: 'Manrope',
          },
          button:{
            // width: 56,
            width: wp('14.4%'),
            // height: 20,
            height:hp('2.5%'),
            backgroundColor:'#7CAABB',
            borderRadius:5,
            
            justifyContent:'center',
            alignItems:'center',
          },
          buttontext:{
            // fontSize:10,
            fontSize:hp('1.25%'),
            fontWeight:'500',
            color:'white',
            fontFamily: 'Manrope',
          },
          secondcontainer:{
            // width: '100%',
            width: wp('90%'),
            // height:256,
            backgroundColor: 'white',
            borderRadius: 20,
            marginTop: 5,
            marginBottom: 5,
            paddingHorizontal: 20,
            paddingVertical:10,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity: 0.22,
            shadowRadius: 2.22,
            elevation: 1,
          },
          insidecontainer:{
    //  width:'100%',
     width:wp('80%'),
    //  height:80,
     height:hp('9.9%'),
     backgroundColor:'#F2F2F2',
     borderRadius:15,
     flexDirection:'row',
     justifyContent:'space-between',
     alignItems:'center',
     marginTop:10,
     padding:20

          },
          subtitle:{
            // fontSize:16,
            fontSize:hp('1.98%'),
            fontWeight:'500',
            color:'black',
            fontFamily: 'Manrope',
          },
        dotcontainer:{
            // width:20,
            width: wp('5%'),
            // height:20,
            height:hp('2.5%'),
            backgroundColor:'#F2F2F2',
            justifyContent:'center',
            alignItems:'center',
            borderRadius:20
        },
          image:{
            // width: 12,
            width: wp('3%'),
            // height: 12,
            height:hp('1.5%'),
            resizeMode: 'contain',
          },
          text:{
            // fontSize:10,
            fontSize:hp('1.25%'),
            fontWeight:'500',
            color:'black',
            marginBottom:10,
            fontFamily: 'Manrope',
          },
          text1:{
            // fontSize:10,
            fontSize :hp('1.25%'),
            fontWeight:'400',
            color:'black',
            marginLeft:10,
            fontFamily: 'Manrope',
          },
          imge:{
            // width: 26,
            width: wp('6.6%'),
            // height: 26,
            height:hp('3.4%'),
            resizeMode: 'contain',
            position:'absolute',
            right:13
          },
          imges:{
             // width: 26,
            width: wp('6.6%'),
            // height: 26,
            height:hp('3.4%'),
            resizeMode: 'contain',
            position:'absolute',
            right:28
          },
          thirdcontainer:{
            // width: '100%',
            width: wp('90%'),
            // height:140,
            height:hp('17.4%'),
            backgroundColor: 'white',
            borderRadius: 20,
            marginTop: 5,
            // marginBottom: 5,
            paddingHorizontal: 20,
            paddingVertical:10,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity: 0.22,
            shadowRadius: 2.22,
            elevation: 1,
          },
          leftconatiner:{
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'space-between'
          },
          pdfimage:{
            // width: 23,
            width: wp('5%'),
            // height: 30,
            height:hp('4%'),
            resizeMode: 'contain',
          },
pdfname:{
  // fontSize:12,
  fontSize:hp('1.5%'),
  fontWeight:'400',
  color:'black',
  marginLeft:20,
  fontFamily: 'Manrope',
},
pdfdate:{
  // fontSize:8,
  fontSize:hp('1.1%'),
  fontWeight:'400',
  color:'#00000080',
  marginLeft:20,
  fontFamily: 'Manrope',
},
attachmentcontainer:{
    // width:'100%',
    width:wp('80%'),
    // height:60,
    height:hp('7.5%'),
    backgroundColor:'#F2F2F2',
    borderRadius:15,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginTop:10,
    padding:20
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
    alignSelf: 'flex-end',
    backgroundColor: 'white',
    // width: 20,
    width: wp('5%'),
    // height: 20,
    height:hp('2.5%'),
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBox: {
    backgroundColor: 'white',
    borderRadius: 20,
    // width: '80%',
    width: wp('64%'),
    paddingHorizontal: 15,
    paddingTop:10,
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
  attachmentModalBox: {
    width:wp('90%'),
    marginBottom:20,
  backgroundColor: '#fff',
  // margin: 30,
  padding: 20,
  borderRadius: 15,
  elevation: 5,
},
modalHeader: {
  fontSize: 16,
  fontWeight: 'bold',
  marginBottom: 10,
  color: 'black',
},
attachmentItem: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 10,
  borderBottomWidth: 0.5,
  borderColor: '#ccc',
},
modalOverlay1: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  justifyContent: 'flex-end',
  alignItems: 'center',
  
},
  closeButton1: {
    backgroundColor: '#32546E',
    padding: 12,
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  
})