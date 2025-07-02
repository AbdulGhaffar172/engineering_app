import { FlatList, StyleSheet, Text, View, TouchableOpacity, Image, Modal, TextInput, ScrollView } from 'react-native'
import React ,{useState} from 'react'
import CustomHeader from '../../../Components/CustomHeader';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import TodoListComponent from '../../../Components/TodoListComponent';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Plus from '../../../Components/Plus';
const recentlyViewed = [
    {
      id: '1', 
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F8F3FF',
    },
    {
      id: '2',
      title: 'Soil Density Test Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F1F8FF',
    },
   
    {
      id: '4',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#FFF5E7',
    },
    {
      id: '5',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#FFF3FC',
    },
    {
      id: '6',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F1F8FF',
    },
    {
      id: '7',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F8F3FF',
    },
  
   
    
    ];

const ReportListScreen = () => {
  const [chatModalVisible, setChatModalVisible] = useState(false);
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
    <View style={{flex:1, padding:20}}>
        
      <CustomHeader />
       <View style={styles.container}>
      <View style={styles.textContainer}>   
                <Text style={styles.text}>To do List</Text> 
                </View>
                 <View style={{
                  // height:'98%',
                  // height: hp('67.8%'),
                  height: hp('67.8%'),
                  }}>
                 <FlatList
              data={recentlyViewed}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                
                <TodoListComponent
                  title={item.title}
                  subtitle={item.subtitle}
                  thirdtitle={item.maintitle}
                  chatboxtitle={item.chatboxtitle}
                  containerColor={item.containerColor}
                onPress={() => setChatModalVisible(true)}
                />
              )}
              
            
            />

                 </View>
       </View>
           {/* {chatModalVisible && (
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
                      
                       
                         <Plus onPress={() => setShowInput(true)}/>
                      
                     </View>
                   )}
                 </View>
               </View>
             )} */}
    </View>
  )
}
export default ReportListScreen
const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:600,
        height: hp('74.5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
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
      
      text: {
        fontWeight: '500',
        // fontSize: 16,
        fontSize: hp('1.98%'),
        color: 'black',
        fontFamily: 'Manrope',
        // marginBottom: 10,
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
    // marginBottom:80,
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
})