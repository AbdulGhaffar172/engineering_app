import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert, Image } from 'react-native'
import React, {useState} from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import Button from '../../Components/Button';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import InvoiceInput from '../../Components/InvoiceInput'
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
const CreateClient = ({navigation}) => {
     const [attachment, setAttachment] = useState(null);

  const pickDocument = async () => {
  try {
    const [file] = await pick({
      allowMultiSelection: false,
      type: [types.images],
    });

    console.log('📁 Picked file:', file);

    if (!file || !file.uri) {
      Alert.alert('Error', 'No file selected');
      return;
    }

    // Set the fileName properly
    const fileName =
      file.name?.trim() ||
      file.fileName?.trim() ||
      file.uri.split('/').pop() ||
      'Document';

    // Copy the file locally
    const [localCopy] = await keepLocalCopy({
      files: [{ uri: file.uri, fileName }],
      destination: 'cachesDirectory',
    });

    const localUri = localCopy?.localUri || localCopy?.uri;

    console.log('📁 Local URI:', localUri);

    if (!localUri) {
      Alert.alert('Error', 'Could not retrieve local file URI');
      return;
    }

    // Create the attachment object
    const newAttachment = {
      uri: localUri,
      name: fileName,
      date: `Added ${new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}`,
    };

    console.log('✅ Final Attachment:', newAttachment);

    setAttachment(newAttachment);
  } catch (err) {
    if (err.name === 'USER_CANCELED') return;
    console.error('❌ Picker error:', err);
    Alert.alert('Error', 'Failed to pick document');
  }
};


  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle title={'Add Client'}/>
      <ScrollView>
      <View style={{
      // height:'75%',
    //   height:hp('100%'),
      }} >
    <View style={{flex:1, backgroundColor:'white', padding:20, marginTop:20, borderRadius:20}}>
      <InvoiceInput title={'Client Name'} placeholder={'Prestige Contracting Company'}/>
       <InvoiceInput title={'Phone Number'} placeholder={'(123) 456-7890'}/>
        <InvoiceInput title={'E-mail'} placeholder={'JohnDoe@gmail.com'}/>
        <InvoiceInput title={'Project Title'} placeholder={'Wellfare System'}/>
         <InvoiceInput title={'Location'} placeholder={'2250 Westlake Blvd, Austin, TX 78758'}/>
           <InvoiceInput title={'Project Date'} placeholder={'12/12/2025'}/>
          <Text style={{color:'black'}}>
            Upload Profile
          </Text>
           <TouchableOpacity onPress={pickDocument} activeOpacity={0.8}>
      <View style={styles.uploadContainer}>
        {attachment ? (
          <Image
            source={{ uri: attachment.uri }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.innerBox}>
            <Image
              source={require('../../Asesst/Upload.png')}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.label}>Drop Your profiles here</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
    </View>
    <View style={{
     // width:150,
           width:wp('38%'),
           //  height:40,
            height:hp('5%'),
        alignSelf:'center', marginVertical:20,  }}>
    <Button title={'Save'} onPress={ () => navigation.goBack()}/>
        </View>
        
    </View>
    </ScrollView>
    </View>
  )
}

export default CreateClient

const styles = StyleSheet.create({
    uploadContainer: {
    width: wp('80%'),
    alignSelf: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: hp('4%'),
    paddingHorizontal: wp('5%'),
    marginTop: hp('2%'),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  innerBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: wp('10%'),
    height: wp('10%'),
    marginBottom: hp('1%'),
  },
  label: {
    color: '#000',
    fontSize: hp('1.8%'),
    fontFamily: 'Manrope-Medium',
  },
 previewImage: {
  width: wp('70%'),
  height: hp('12%'),
  borderRadius: 10,
  alignSelf: 'center',
},

})