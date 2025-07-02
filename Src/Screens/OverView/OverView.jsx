import {StyleSheet,Text,View,TouchableOpacity,Image,FlatList,Modal,TextInput,} from 'react-native';
import React, {useState} from 'react';
import Antdesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import ResourcesList from '../../Components/ResourcesList';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {pick, keepLocalCopy, types} from '@react-native-documents/picker';
import {WebView} from 'react-native-webview';
import {widthPercentageToDP as wp,heightPercentageToDP as hp,} from 'react-native-responsive-screen';
const allResources = [
  {
    id: '1',
    colors: ['#FA8B9F', '#FA8B9F'],
    image: require('../../Asesst/resource1.png'),
    title: 'Jack',
    subtitle: 'Civil Engineer',
    containerColor: '#FFF3FC',
  },
  {
    id: '2',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Teddy',
    subtitle: 'Welder',
    containerColor: '#F1F8FF',
  },
  {
    id: '3',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource3.png'),
    title: 'Alexander',
    subtitle: 'Plumber',
    containerColor: '#F1F8FF',
  },
  {
    id: '4',
    colors: ['#F8CC88', '#F8CC88'],
    image: require('../../Asesst/resource4.png'),
    title: 'Edward',
    subtitle: 'AC Cleaner',
    containerColor: '#FFF5E7',
  },
];
const OverView = ({navigation}) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedAttachmentIndex, setSelectedAttachmentIndex] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [resources, setResources] = useState(allResources.slice(0, 2)); // Show initial 3
  // const [modalVisible2, setModalVisible2] = useState(false);
  const [selected, setSelected] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState(null);
  const getAddressFromCoords = async (lat, lng) => {
    try {
     const response = await fetch(
  `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
  {
    headers: {
      'User-Agent': 'Engineering_App/1.0 (abdulghaffar3230@gmail.com)',
    },
  }
);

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
  const handleMapMessage = event => {
    const {lat, lng} = JSON.parse(event.nativeEvent.data);
    setSelectedCoords({lat, lng});
    getAddressFromCoords(lat, lng); // Fetch the address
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
  const handleAddResource = () => {
    if (selected && !resources.find(r => r.id === selected.id)) {
      setResources([...resources, selected]);
    }
    setModalVisible2(false);
    setSelected(null);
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
      const fileName =
        (file.name && file.name.trim()) ||
        (file.fileName && file.fileName.trim()) ||
        file.uri.split('/').pop() ||
        'Document';
      const [localCopy] = await keepLocalCopy({
        files: [{uri: file.uri, fileName: fileName}],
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
        const removeAttachment = (indexToRemove) => {
  setAttachments(prev => prev.filter((_, index) => index !== indexToRemove));
};

  return (
    <View style={styles.container}>
      <View style={styles.infoBox}>
        <Text style={styles.heading}>Description</Text>
        <Text style={styles.bodyText}>
          The process of examining welded joints to ensure they meet quality and
          safety standards.
        </Text>
      </View>
      <View style={styles.infoBox1}>
        <Text style={styles.heading1}>Client's Info</Text>
        <View style={styles.infoRow}>
          <Image
            source={require('../../Asesst/Client.png')}
            style={{width: wp('3.15%'), height: hp('1.5%'), marginRight: 5}}
          />
          <Text style={styles.infoLabel}>Client Name:</Text>
          <Text style={styles.infoValue}>John</Text>
        </View>
        <View style={styles.infoRow}>
          <Image
            source={require('../../Asesst/Phone.png')}
            style={{width: wp('2.3%'), height: hp('1.5%'), marginRight: 7}}
          />
          <Text style={styles.infoLabel1}>Contact number:</Text>
          <Text style={styles.infoValue}>+923407001729</Text>
        </View>
      </View>
      <View style={styles.locationBox}>
        <Text style={styles.locationLabel}>Location:</Text>
        {/* {selectedAddress !== 'No Address Found yet' && (
          <Text style={styles.locationText}>{selectedAddress}</Text>
        )} */}
        <Text style={styles.locationText}>{
          selectedAddress ? selectedAddress : 'No Address Found yet'}</Text>
        <TouchableOpacity
          style={styles.edit}
          onPress={() => setMapModalVisible(true)} activeOpacity={0.7}>
          <Text style={styles.editText}>Open map</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.thirdContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.subtitle}>Attachment</Text>
          <TouchableOpacity onPress={pickDocument} >
            <Feather name="plus" size={12} color="black" />
          </TouchableOpacity>
        </View>
        {attachments.length === 0 && (
          <Text style={styles.noAttachmentText}>No Attachments yet</Text>
        )}
        {attachments.length === 1 && (
          <View style={styles.attachmentContainer}>
            <View style={styles.leftContainer}>
              <Image
                source={require('../../Asesst/pdf.png')}
                style={styles.pdfImage}
              />
              <View>
                <Text style={styles.pdfName}>{attachments[0].name}</Text>
                <Text style={styles.pdfDate}>
                  Added {new Date().toLocaleDateString()}
                </Text>
              </View>
            </View>
            <TouchableOpacity
            activeOpacity={0.7}
              onPress={() => {
  setSelectedAttachmentIndex(0); // ← for FlatList
  setModalVisible(true);
}}
              style={{width: '10%', height: '50%'}}>
              <Entypo name="dots-three-vertical" size={10} color="black" />
            </TouchableOpacity>
          </View>
        )}
        {attachments.length > 1 && (
          <FlatList
            data={attachments}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <View style={[styles.attachmentContainer, {marginRight: 10}]}>
                <View style={styles.leftContainer}>
                  <Image
                    source={require('../../Asesst/pdf.png')}
                    style={styles.pdfImage}
                  />
                  <View>
                    <Text style={styles.pdfName}>{item.name}</Text>
                    <Text style={styles.pdfDate}>
                      Added {new Date().toLocaleDateString()}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => {
  setSelectedAttachmentIndex(0);
  setModalVisible(true);
}}

                  style={{width: '10%', height: '50%'}}>
                  <Entypo name="dots-three-vertical" size={10} color="black" />
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>
      <View style={styles.resourcesHeader}>
        <Text style={styles.resourceTitle}>Resources</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
          activeOpacity={0.7}
            style={styles.addBtn}
            onPress={() => navigation.navigate('AddNewResource')}>
            <Antdesign name="plus" size={10} color="white" />
            <Text style={styles.addText}>Add New</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.viewAll}
            onPress={() => navigation.navigate('Resources')}>
            <Text style={styles.viewAllText}>View All</Text>
            <TouchableOpacity style={styles.arrowContainer}>
              <Antdesign name="arrowright" size={10} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{paddingHorizontal: 20, height: hp('18%')}}>
        <FlatList
          data={resources}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <ResourcesList
              onPress={() => navigation.navigate('Resource')}
              colors={item.colors}
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
              containerColor={item.containerColor}
              onEdit={() => console.log('Edit')}
              onDelete={() =>
                setResources(resources.filter(r => r.id !== item.id))
              }
            />
          )}
        />
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {}}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 4,
              }}
              onPress={() => {
  removeAttachment(selectedAttachmentIndex);
  setModalVisible(false);
}}
>
              <Antdesign name="delete" size={15} color="black" />
              <Text style={styles.modalText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 4,
              }}
              onPress={() => {setModalVisible(false) , pickDocument()}}>
              <Antdesign name="edit" size={15} color="black" />
              <Text style={styles.modalText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 4,
              }}
              onPress={() => setModalVisible(false)}>
              <MaterialCommunityIcons
                name="share-outline"
                size={15}
                color="black"
              />
              <Text style={styles.modalText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* <Modal
        visible={modalVisible2}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible2(false)}>
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent1}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setModalVisible2(false)}
                style={styles.iconButton}>
                <AntDesign name="arrowleft" size={15} color="black" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Add Resources</Text>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => setModalVisible2(false)}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchSection}>
              <TextInput
                placeholder="Search here"
                placeholderTextColor="#00000080"
                style={styles.searchInput}
              />
              <TouchableOpacity style={styles.iconButton}>
                <AntDesign name="search1" size={15} color="black" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Entypo name="dots-three-vertical" size={15} color="black" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={allResources}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TouchableOpacity
                activeOpacity={0.7}
                  style={[
                    styles.selectItem,
                    selected?.id === item.id && styles.selectedItem,
                  ]}
                  onPress={() => setSelected(item)}>
                  <Image source={item.image} style={styles.resourceImage} />
                  <View>
                    <Text style={styles.selectText}>{item.title}</Text>
                    <Text style={styles.selectSub}>{item.subtitle}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible2(false)}>
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleAddResource}>
                <Text style={styles.closeButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}
      <Modal visible={mapModalVisible} animationType="slide">
        <View style={{flex: 1}}>
          <WebView
            originWhitelist={['*']}
            source={{html: mapHTML}}
            onMessage={handleMapMessage}
            javaScriptEnabled
            style={{flex: 1}}
          />
          <TouchableOpacity
            style={styles.closeButton1}
            onPress={() => setMapModalVisible(false)}>
            <Text style={styles.closeText}>Close Map</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};
export default OverView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },
  infoBox: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
  },
  infoBox1: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
  },
  heading: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
  heading1: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
  bodyText: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  infoLabel: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginHorizontal: 5,
    fontFamily: 'Manrope',
  },
  infoLabel1: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    marginHorizontal: 5,
    fontFamily: 'Manrope',
  },
  infoValue: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: '#00000080',
    fontFamily: 'Manrope',
  },
  locationBox: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationLabel: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginVertical: 10,
    fontFamily: 'Manrope',
  },
  locationText: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    // width: '55%',
    width: hp('18.7%'),
    marginLeft: 15,
    fontFamily: 'Manrope',
  },
  edit: {
    backgroundColor: '#7CAABB',
    // padding: 4,
    // height:20,
    height: hp('2.5%'),
    // paddingHorizontal: 5,
    borderRadius: 5,
    // width: 56,
    width: wp('15%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    color: 'white',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  thirdContainer: {
    // width: '90%',
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  attachmentContainer: {
    // width:186,
    width: wp('50%'),
    // height: 40,
    backgroundColor: 'white',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfImage: {
    // width: 15,
    width: wp('3.8%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  pdfName: {
    width: wp('34%'),
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  pdfDate: {
    // fontSize: 8,
    fontSize: hp('1.1%'),
    fontWeight: '400',
    color: '#00000080',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  resourcesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  resourceTitle: {
    color: 'black',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7CAABB',
    padding: 3,
    marginTop: 3,
    borderRadius: 5,
    marginRight: 10,
  },
  addText: {
    color: 'white',
    marginLeft: 3,
    marginRight: 3,

    // fontSize:10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    color: 'black',
    // fontSize: 12,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    marginRight: 5,
    fontFamily: 'Manrope',
  },
  arrowContainer: {
    // width: 14,
    width: wp('3.7%'),
    // height: 14,
    height: hp('1.7%'),
    borderRadius: 7,
    backgroundColor: '#32546E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  modalView: {
    // width:83,
    // height:86,
    width: wp('22%'),
    height: hp('11%'),
    // margin: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    marginTop: hp('43%'),
    marginLeft: wp('50%'),
    // padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginLeft: 7,
    textAlign: 'center',
    color: 'black',
  },
  modalButton: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  modalButtonText: {
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  noAttachmentText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    marginVertical: 10,
  },
  modalWrapper: {
    flex: 1,
    backgroundColor: '#00000050',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent1: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    // width: '90%',
    width: wp('90%'),
    // maxHeight: '90%',
    maxHeight: hp('90%'),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '600',
    color: 'black',
  },
  skipText: {
    // fontSize: 12,
    fontSize: hp('1.25%'),
    fontWeight: '400',

    color: 'black',
  },
  iconButton: {
    marginLeft: 5,
    padding: 6,
    borderRadius: 20,
    backgroundColor: '#F2F2F2',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: wp('70%'),
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: hp('1.5%'),
    // height: 35,
    height: hp('4.3%'),
    marginRight: 10,
    color: 'black',
  },
  selectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 5,
    borderRadius: 10,
    backgroundColor: '#F2F2F2',
  },
  selectedItem: {
    backgroundColor: '#CDEFFF',
  },
  selectText: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '600',
    color: 'black',
  },
  selectSub: {
    marginTop: 5,
    // fontSize: 10,
    fontSize: hp('1.25%'),
    color: 'gray',
    // color: '#00000000',
  },
  resourceImage: {
    // width: 35,
    width: wp('9%'),
    // height: 35,
    height: hp('4.3%'),
    borderRadius: 20,
    marginRight: 10,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  closeButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#7CAABB',
    borderRadius: 8,
  },
  closeButtonText: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    color: 'white',
    fontWeight: '600',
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
});
