import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, Modal } from 'react-native'
import React, { useState} from 'react'
import EvilIcons from 'react-native-vector-icons/EvilIcons';    
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import HeaderwTitle from '../../Components/HeaderwTitle';
import InputwTitle from '../../Components/InputwTitle';
import Location from '../../Components/Location';
import { WebView } from 'react-native-webview';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const ClientDetails = () => {
   const [selectedAddress, setSelectedAddress] = useState('');
       const [mapModalVisible, setMapModalVisible] = useState(false);
       const [selectedCoords, setSelectedCoords] = useState(null);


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
      <View style={{flex:1, padding:20, alignItems:'center'}}>
        <View style={{
          // width:'100%',
          width:wp('90%')

        }}>
      <HeaderwTitle  title={'Client Details'}/>
      </View>
       <View style={styles.container}>
         <View style={styles.textContainer}>   
                      <Text style={styles.text}>Client’s Info</Text> 
                      </View>
                      <InputwTitle  title={'Client’s Name'} placeholder={'John Doe'} icon={<EvilIcons name="user" size={24} color="black" />}  />
                      <InputwTitle  title={'Contact Number'} placeholder={'(123) 456-7890'} icon={<Feather name="phone-call" size={16} color="black" />}  />
                      <InputwTitle  title={'E-mail'} placeholder={'John Doe@gmail.com'} icon={<Fontisto name="email" size={16} color="black" />}  />
                      <Location  title={'Location'} placeholder={ 
                        selectedAddress
                          ? selectedAddress
                          : 'NO LOCATION SELECTED'
                      } 
                        icon={<EvilIcons name="location" size={24} color="black" />}  onPress={() => setMapModalVisible(true)}/>
                      <View style={styles.textContainer}>   
                      <Text style={styles.text1}>Associated Projects</Text> 
                      </View>
                      <InputwTitle  title={'Project Title'} placeholder={'Green Villa Renovation'} icon={<Image source={require('../../Asesst/task1.png')} style={{
                        // width:20,
                        width:wp('4%'),
                        //  height:18,
                         height:hp('1.7%')
                         }} />} />
                      <InputwTitle  title={'Project Date'} placeholder={'02/02/2025'} icon={<MaterialCommunityIcons name="calendar-month-outline" size={20} color="black" />}  />

        </View>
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
    )
        }

export default ClientDetails ;

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width:wp('90%'),
        // height:690,
        height:hp('85.2%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
        padding: 20,
        elevation: 1,
      },
      textContainer: {
    
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // marginVertical:5
      }, 
      text: {
        fontWeight: '600',
        // fontSize: 15,
        fontSize:hp('1.8%'),
        // marginBottom: 10,
        color:'black',
        fontFamily: 'Manrope',
      },
        text1: {
        fontWeight: '600',
        // fontSize: 15,
        fontSize:hp('1.8%'),
        marginTop:15,
        color:'black',
        fontFamily: 'Manrope',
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