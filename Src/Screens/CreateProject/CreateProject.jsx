import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Modal,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import HeaderwTitle from '../../Components/HeaderwTitle';
import InputwTitle from '../../Components/InputwTitle';
import CustomButton from '../../Components/CustomButton';
import DocumentPicker from '@react-native-documents/picker';
import Entypo from 'react-native-vector-icons/Entypo';
import Location from '../../Components/Location';
import AddResources from '../../Components/AddResources';
import LinearGradient from 'react-native-linear-gradient';
import ServicesTopTabNavigation from '../../Navigations/ServicesTopTabNavigation/ServicesTopTabNavigation';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { WebView } from 'react-native-webview';
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
import CompanyDropDown from '../../Components/CompanyDropDown';
import InputWithDropdown from '../../Components/InputWithDropdown';
import ResourcesList from '../../Components/ResourcesList'; // ✅ create or use your component
import APIS from '../../lib/API';
const { width } = Dimensions.get('window');
const CreateProject = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [clients, setClients] = useState([]);
  const [selectedclient, setSelectedClient] = useState(null);
  const [companies, setCompanies] = useState([]);   // list
const [selectedCompany, setSelectedCompany] = useState(null);
 const [professionalEntries, setProfessionalEntries] = useState([]);
  const [fieldEntries, setFieldEntries] = useState([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [modalVisible3, setModalVisible3] = useState(false);
  const [modalVisible4, setModalVisible4] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState(null);
  const [attachments, setAttachments] = useState([]);

  // ✅ Resources API state
const [resources, setResources] = useState([]);
const [loading, setLoading] = useState(true);
const [selectedResources, setSelectedResources] = useState([]); // ✅ added

const toggleResource = (id) => {
  setSelectedResources((prev) =>
    prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
  );
};

  // ✅ Fetch resources
  const GetResource = async () => {
    try {
      const response = await fetch(APIS.resources, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Resources:", result);

      if (result?.data) {
        setResources(result.data);
      } else {
        setResources([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching resources:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetResource();
  }, []);
    const GetCompanies = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.fetchcompanies,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Companies:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setCompanies(formatted);
      } else {
        setCompanies([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetCompanies();
  }, []);

   const GetClients = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.dropdownclients,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Clients:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setClients(formatted);
      } else {
        setClients([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetClients();
  }, []);


const Projects = async () => {
  try {
    // ✅ Merge both services
    const mergedServices = [...(professionalEntries || []), ...(fieldEntries || [])];

    // ✅ Clean and filter only valid services
    const projectServices = mergedServices
      .filter(item => item?.service_id && item?.unit && item?.rate) // must have all three
      .map(item => ({
        service_id: Number(item.service_id),
        unit: Number(item.unit),
        cost: Number(item.rate),
      }));

    const formData = new FormData();

    formData.append("code", number);
    formData.append("company_id", selectedCompany?.id ?? "");
    formData.append("client_id", selectedclient?.id ?? "");
    formData.append("client_name", selectedclient?.value ?? "");
    formData.append("email", email || "");
    formData.append("phone", phone || "");
    formData.append("title", title || "");
    formData.append("description", description || "");
    formData.append("address", selectedAddress || "");

    // 🔹 Resources
    if (selectedResources?.length) {
      selectedResources.forEach((resId, i) => {
        formData.append(`resource_ids[${i}]`, resId);
      });
    }

    // 🔹 Documents
    if (attachments?.length > 0) {
      attachments
        .filter(file => file?.uri)
        .forEach((file, i) => {
          const isPdf = file.name?.toLowerCase().endsWith(".pdf");
          formData.append(`documents[${i}]`, {
            uri: file.uri,
            type: isPdf ? "application/pdf" : "image/jpeg",
            name: file.name || `file_${i}.${isPdf ? "pdf" : "jpg"}`,
          });
        });
    }

    // 🔹 Project Services (must be array)
    projectServices.forEach((srv, i) => {
      formData.append(`project_services[${i}][service_id]`, srv.service_id);
      formData.append(`project_services[${i}][unit]`, srv.unit);
      formData.append(`project_services[${i}][cost]`, srv.cost);
    });

    // 📋 Debug log before sending
    console.warn("📤 Final Project Services:", projectServices);

    const response = await fetch(APIS.projects, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${global.UserToken}`,
      },
      body: formData,
    });

   const result = await response.json();
console.warn("✅ Project Create API Response:", result);

if (response.ok && result.data) {
  // Alert.alert("Success", "Project created successfully");
  setModalVisible3(true);
} else {
  Alert.alert("Error", JSON.stringify(result.errors || result.message || "Unknown error"));
}

  } catch (error) {
    console.warn("❌ Error:", error);
    Alert.alert("Error", "Failed to create Project");
  }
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

       const removeAttachment = (indexToRemove) => {
    setAttachments(prev => prev.filter((_, index) => index !== indexToRemove));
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
  const handleSave = () => {
    setModalVisible(true);
  };

  return (
    
    <ScrollView style={{ flex: 1, padding: 20,}}>
      <HeaderwTitle title={'Create New Project'} />
      <View style={{ backgroundColor: 'white', marginVertical: 20, borderRadius: 20, padding: 20 }}>
        <InputwTitle
          title={'Project Title'}
          placeholder={'Westlake Commercial Complex - Phase II'}
          onChangeText={setTitle}
          value={title}
          icon={<Image source={require('../../Asesst/task1.png')} style={{
            // width:20,
            width:wp('5.3%'),
            //  height:18,
             height:hp('2.2%'),

            }} />}
        />
        <InputwTitle
          title={'Project No'}
          placeholder={'SDF4536'}
          onChangeText={setNumber}
          value={number}
          icon={<Image source={require('../../Asesst/task1.png')} style={{
            // width:20,
            width:wp('5.3%'),
            //  height:18,
             height:hp('2.2%'),

            }} />}
        />

                
                <InputWithDropdown
            title={"Company"}
            placeholder={"Select Company"}
            icon={
              <Image
                source={require("../../Asesst/company.png")}
                style={styles.icon}
              />
            }
            item={companies}
            onSelect={(item) => setSelectedCompany(item)} // ✅ full object
          />
             
        <Text style={styles.sectionTitle}>Client's Info</Text>
        <View>
           <TouchableOpacity style={{ backgroundColor:'#F1F8FF', 
                      // width:'20%' ,
                      width:wp('15%'),
                      // height:20,
                      height: hp('2.5%'),
                       justifyContent:'center', alignItems:'center', borderRadius:10,
                        alignSelf:'flex-end',
                        position:'absolute',
                        top:9,
                        }} onPress={()=>{navigation.navigate('CreateClient')}}>
                          <Text style={{color:'#90C9FC', fontSize: hp('1.25%'),fontWeight:'500', fontFamily: 'Manrope',
                          }}>Add New</Text></TouchableOpacity>
        </View>
         {/* <CompanyDropDown placeholder={'Select Client'} title={'Client Name'} company={client} icon={ <Image
                  source={require('../../Asesst/Client.png')}
                  style={{
                     width:wp('5.3%'),
            //  height:20,
             height:hp('2.48%'),
                  }}
                />}/> */}
                <InputWithDropdown
            title={"Client Name"}
            placeholder={"Select Client"}
            icon={
              <Image
                source={require("../../Asesst/Client.png")}
                style={{ width: wp("5.3%"), height: hp("2.48%") }}
              />
            }
            item={clients}
            onSelect={(item) => setSelectedClient(item)} // ✅ full object
          />
        {/* <InputwTitle
          title={"Client's Name"}
          placeholder={'Evergreen Property Developers'}
          icon={<Image source={require('../../Asesst/Client.png')} style={{
            // width:20,
            width:wp('5.3%'),
            //  height:20,
             height:hp('2.48%'),
            }} />}
        /> */}
       <Location  title={'Location'} placeholder={ 
        selectedAddress
        ? selectedAddress
        : 'NO LOCATION SELECTED'
      }
       icon={<Image source={require('../../Asesst/Location.png')} style={{
        // width:14, 
        width:wp('3.5%'),
        // height:20,
        height:hp('2.5%'),

        }} />}  
        onPress={() => setMapModalVisible(true)}/>
        <View style={{ marginVertical: 10 }}>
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
            onChangeText={setDescription}
            value={description}
          />
        </View>
      </View>
      <View style={{ alignItems: 'center', 
      marginBottom: 40,
      marginTop: hp('1%'),

       }}>
        <CustomButton name={'Save'} onPress={handleSave} />
      </View>

      {/* Upload Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent}>
            <View>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'#F2F2F2', padding:5, borderRadius:30,
               width:wp('90%'),  }}>
                    <TouchableOpacity onPress={() => setModalVisible(false)} style={{
                      // width:30,
                      width:wp('8%'),
                      //  height:30,
                       height:hp('3.56%'),
                        borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <AntDesign name="arrowleft" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={{color:'black', 
                    // fontSize:16,
                    fontSize: hp('1.98%'),
                       fontWeight:'700', fontFamily: 'Manrope',}}>
                        Add Documents
                    </Text>
                    <TouchableOpacity onPress={() => {setModalVisible(false), setModalVisible1(true)}} style={{
                      // width:30, 
                      width:wp('8%'),
                      // height:30,
                      height:hp('3.56%'),
                       borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <Text style={{color:'black', 
                          // fontSize:10,
                          fontSize: hp('1.23%'),
                           fontFamily: 'Manrope',}}>
                          Skip
                        </Text>
                    </TouchableOpacity>
                  </View>
                  </View>
                  <View style={styles.uploadBox}>
  <TouchableOpacity onPress={pickDocument}>
    <Image
      source={require('../../Asesst/Upload.png')}
      style={styles.uploadIcon}
    />
  </TouchableOpacity>

  {attachments.length === 0 ? (
    <Text style={styles.uploadText}>
                Upload documents / Attachments here
              </Text>
  ) : (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.attachmentScrollContainer}
    >
      {attachments.map((attachment, index) => (
        <View key={index} style={styles.attachmentContainer}>
          <Text style={styles.attachmentName}>{attachment.name}</Text>
          <TouchableOpacity onPress={() => removeAttachment(index)}>
            <AntDesign name="close" size={20} color="black" />
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  )}
</View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() =>{setModalVisible1(true), setModalVisible(false)}}
            >
              <Text style={styles.closeButtonText}>Next</Text>
              <AntDesign name="arrowright" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>



      {/* Upload Modal 2*/}
      <Modal
        visible={modalVisible1}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible1(false)}
      >
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent}>
            <View>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'#F2F2F2', padding:5, borderRadius:30, 
              // width:'100%',
              width:wp('90%'),
             
              }}>
                    <TouchableOpacity onPress={() => {setModalVisible1(false), setModalVisible(true)}} style={{
                      // width:30,
                      width:wp('8%'),
                      //  height:30,
                       height:hp('3.56%'),
                        borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <AntDesign name="arrowleft" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={{color:'black',
                      //  fontSize:16,
                       fontSize: hp('1.98%'),
                        fontWeight:'700', fontFamily: 'Manrope',}}>
                        Add Resources
                    </Text>
                    <TouchableOpacity onPress={() =>{setModalVisible4(true), setModalVisible1(false)}} style={{width:30, height:30, borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <Text style={{color:'black', 
                          // fontSize:10,
                          fontSize: hp('1.23%'),
                           fontFamily: 'Manrope',}}>
                          Skip
                        </Text>
                    </TouchableOpacity>
                  </View>
                  </View>
            <TouchableOpacity style={styles.uploadBox} onPress={()=> {setModalVisible2(true), setModalVisible1(false)}}>
              <Image source={require('../../Asesst/AddResource.png')} style={styles.uploadIcon} />
              <Text style={styles.uploadText}>
              Click here to add resources
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() =>{setModalVisible4(true), setModalVisible1(false)}}
            >
              <Text style={styles.closeButtonText}>Next</Text>
              <AntDesign name="arrowright" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>



       {/* Upload Modal 3*/}
       <Modal
        visible={modalVisible2}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible2(false)}>
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent1}>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'#F2F2F2', padding:5, borderRadius:30, 
              width:wp('82%')
              }}>
                    <TouchableOpacity onPress={() => {setModalVisible2(false), setModalVisible1(true)}} style={{
                      // width:30,
                      width:wp('8%'),
                      // height:30,
                      height:hp('3.56%'),
                      borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <AntDesign name="arrowleft" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={{color:'black',
                      //  fontSize:16,
                       fontSize: hp('1.98%'),
                        fontWeight:'700', fontFamily: 'Manrope',}}>
                        Add Resources
                    </Text>
                    <TouchableOpacity onPress={() => {setModalVisible2(false), setModalVisible4(true)}} style={
                      {
                        // width:30,
                        width:wp('8%'),
                      //  height:30,
                       height:hp('3.56%'),
                        borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <Text style={{color:'black', 
                        // fontSize:10,
                        fontSize: hp('1.23%'),
                           fontFamily: 'Manrope',}}>
                          Skip
                        </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{flexDirection:'row', alignItems:'center', marginVertical:10}}>
                    <TextInput placeholder='Search here' placeholderTextColor={'#00000080'} style={{backgroundColor:'#F2F2F2', marginVertical:10, paddingVertical:0, paddingHorizontal:20, borderRadius:30, color:'black', 
                      // width:'70%',
                      width:wp('56%'),
                       marginRight:20, color:'black', 
                      //  height:30,
                       height:hp('3.62%'),
                       }}/>
                    <TouchableOpacity style={{
                      // width:30,
                      width:wp('8%'),
                      //  height:30, 
                       height:hp('3.56%'),
                       borderRadius:30, backgroundColor:'#F2F2F2', alignItems:'center', justifyContent:'center', marginRight:20}}>
                        <AntDesign name="search1" size={20} color="black" />
                    </TouchableOpacity>
                    <TouchableOpacity  style={{
                      // width:30,
                      width:wp('8%'), 
                      // height:30,
                      height:hp('3.56%'),
                       borderRadius:30, backgroundColor:'#F2F2F2', alignItems:'center', justifyContent:'center'}}>
                        <Entypo name="dots-three-vertical" size={20} color="black" />
                    </TouchableOpacity>
                  </View>
                  <View style={{flexDirection:'row', alignItems:'center', height:hp('47%')}}>
                  {loading ? (
  <Text style={{ textAlign: "center", marginTop: 20 }}>Loading...</Text>
) : (
<FlatList
  data={resources}
  keyExtractor={(item) => item.id.toString()}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => (
    <AddResources
      colors={item.colors || ["#8EC7FC", "#8EC7FC"]}
      image={item.image_url ? { uri: item.image_url } : require("../../Asesst/resource1.png")}
      title={item.name}
      subtitle={item.type}
      containerColor={item.containerColor || "#F1F8FF"}
      checked={selectedResources.includes(item.id)} // ✅ fixed
      onToggle={() => toggleResource(item.id)} // ✅ fixed
    />
  )}
/>

)}

            </View>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {setModalVisible1(true), setModalVisible2(false)}}
            >
              <Text style={styles.closeButtonText}>Cancel</Text>
              
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {setModalVisible4(true), setModalVisible2(false)}}
            >
              <Text style={styles.closeButtonText}>Save</Text>
              
            </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

       <Modal
        visible={modalVisible4}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible4(false)}>
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent1}>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:'#F2F2F2', padding:5, borderRadius:30,
              //  width:'100%',
               width:wp('84%'),
              
               }}>
                    <TouchableOpacity onPress={() => {setModalVisible4(false), setModalVisible1(true)}} style={{
                      // width:30,
                      width:wp('8%'),
                      //  height:30,
                       height:hp('3.56%'),
                        borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <AntDesign name="arrowleft" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={{color:'black', 
                    // fontSize:16,
                    fontSize: hp('1.98%'),
                       fontWeight:'700', fontFamily: 'Manrope',}}>
                        Add Services
                    </Text>
                    <TouchableOpacity onPress={() => {setModalVisible2(false), setModalVisible3(true)}} style={{
                      // width:30,
                      width:wp('8%'),
                      //  height:30,
                       height:hp('3.56%'), 
                       borderRadius:30, backgroundColor:'white', alignItems:'center', justifyContent:'center'}}>
                        <Text style={{color:'black', 
                          // fontSize:10,
                          fontSize: hp('1.23%'),
                           fontFamily: 'Manrope',}}>
                          Skip
                        </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{flex:1}}>
                  <ServicesTopTabNavigation
        onChangeProfessionalEntries={setProfessionalEntries}
        onChangeFieldEntries={setFieldEntries}
      />


                  </View>
                 
                 
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:13}}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {setModalVisible1(true), setModalVisible4(false)}}
            >
              <Text style={styles.closeButtonText}>Cancel</Text>
              
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {Projects(); }}
            >
              <Text style={styles.closeButtonText}>Save</Text>
              
            </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>



      <Modal
        visible={modalVisible3}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible3(false)}
      >
        <View style={styles.modalWrapper3}>
          <View style={styles.modalContent3}>
           <Image source={require('../../Asesst/Congrates.png')} style={styles.img} />
            <Text style={styles.modalTitle1}>You have successfully created a new project</Text>
            <LinearGradient
              colors={['#32546E', '#326E9C']}
              start={{ x: 1, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.closeButton3}
            >
            <TouchableOpacity
              // style={styles.closeButton}
              onPress={() =>{ setModalVisible3(false), navigation.goBack()}}
            >
              <Text style={styles.closeButtonText1}>Done</Text>
              
            </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>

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

    </ScrollView>
  );
};

export default CreateProject;

const styles = StyleSheet.create({
  sectionTitle: {
    // fontSize: 15,
    fontSize: hp('1.9%'),
    fontWeight: '600',
    // marginLeft: 5,
    marginVertical: 10,
    color: 'black',
    fontFamily: 'Manrope',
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
    marginVertical: 10,
    padding: 10,
    borderRadius: 10,
    // height: 100,
    height: hp('12.54%'),
    textAlignVertical: 'top',
    color: 'black',
  },
  modalWrapper: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
    alignItems: 'center',
    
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
  modalContent: {
    width: width * 1,
    // height: 330,
    height: hp('40.7%'),
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    
    alignItems: 'center',
  },
  modalContent1: {
    // width: width * 0.9,
    width: wp('92%'),
    // height: 580,
    
    height: hp('71.7%'),
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    // alignItems: 'center',
  },
  modalTitle: {
    // fontSize: 18,
    fontSize: hp('2.2%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
    fontFamily: 'Manrope',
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
  uploadBox: {
    // width: '100%',
    width: wp('90%'),
    // height: 140,
height: hp('18%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  uploadText: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    marginTop: 10,
    color: 'black',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom:33,
    fontFamily: 'Manrope',
  },
  closeButton: {
    flexDirection: 'row',
    backgroundColor: '#32546E',
    // width:120,
    width: wp('30%'),
    // height:40,
    height: hp('5%'),
    borderRadius: 10,
    // paddingVertical: 10,
    // paddingHorizontal: 30,
    alignItems:'center',
    justifyContent: 'center',
  },
  closeButton3: {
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
  closeButtonText: {
    // fontSize: 16,
    fontSize: hp('2%'),
    color: '#fff',
    fontWeight: '600',
    marginRight: 5,
    fontFamily: 'Manrope',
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
  uploadIcon:{
    // width: 50,
    weight: wp('5%'),
    // height: 50,
    height: hp('6.1%'),
    borderRadius: 13,
    resizeMode: 'contain',
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginTop:30,
  },
  img:{
    // width: 80,
    width: wp('21.5%'),
    // height: 80,
    height: hp('9.9%'),
    resizeMode: 'contain',
    marginBottom: 30,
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
  attachmentScrollContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  // paddingVertical: 5,
},

attachmentContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'white',
  borderRadius: 5,
  marginHorizontal: hp('1%'),
  paddingHorizontal: hp('0.5%'),
  paddingVertical: hp('0.5%'),
},

attachmentName: {
  maxWidth: wp ('48%'),
  color: '#333',
  marginRight: 5,
},
icon: {
    width: wp('4%'),
    height: hp('2.2%'),
  },
});
