import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Plus from '../../../Components/Plus';

const initialMessages = [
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
    name: 'Ali',
    time: '03:40 pm',
    msg: 'Okay',
  },
];

const UserProjectNotes = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputVisible, setInputVisible] = useState(false);
  const [text, setText] = useState('');

  const handleAddMessage = () => {
    if (text.trim() === '') return;

    const newMessage = {
      id: Date.now(),
      name: 'You',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      msg: text,
    };

    setMessages([...messages, newMessage]);
    setText('');
    setInputVisible(false);
  };

  return (
    <KeyboardAvoidingView
      style={{flex: 1, backgroundColor: 'white'}}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{flex: 1, paddingHorizontal: 20}}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {messages.map(item => (
                <View key={item.id} style={styles.messageBox}>
                  <Text style={styles.messageText}>{item.msg}</Text>
                  <View style={styles.messageFooter}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Image
                        source={require('../../../Asesst/boy.png')}
                        style={{
                          // width: 10,
                         width: wp('2.5%'),
                          // height: 10,
                          height: hp('1.3%'),
                           marginRight: 5}}
                      />
                      <Text style={styles.messageSender}>{item.name}</Text>
                    </View>
                    <Text style={styles.messageTime}>{item.time}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>

        {inputVisible && (
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              value={text}
              onChangeText={setText}
              placeholder="Type your message"
              placeholderTextColor="#888"
            />
            <TouchableOpacity onPress={handleAddMessage} style={styles.sendBtn}>
              <Text style={{color: 'white', fontSize: hp('1.5%')}}>Send</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.plusWrapper}>
          <Plus onPress={() => setInputVisible(true)} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default UserProjectNotes;

const styles = StyleSheet.create({
  modalOverlay: {
    marginTop: 5,
    paddingHorizontal: 20,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalBox: {
    // width: '115%',
    width: wp('79.5%'),
    // height: 430,
    height: hp('53.2%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 21,
    paddingTop: 20,
    paddingBottom: 20,
    elevation: 1,
  },
  messageBox: {
    // width: '90%',
    width:'auto',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 4,
    marginTop: 10,
    marginBottom: 10,
  },
  messageText: {
    // lineHeight: 20,
    lineHeight: hp('2.48%'),
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginBottom: 4,
    fontFamily: 'Manrope',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  messageSender: {
    // fontSize: 8,
    fontSize: hp('1.1%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  messageTime: {
    // fontSize: 8,
    fontSize: hp('1.1%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  plusWrapper: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  inputBox: {
    width:wp('68.5%'),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
  },
  input: {
    flex: 1,
    // fontSize: 12,
    fontSize: hp('1.5%'),
    color: 'black',
  },
  sendBtn: {
    backgroundColor: '#7CAABB',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginLeft: 10,
  },
});
