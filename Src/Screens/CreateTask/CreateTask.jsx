import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import React, { useEffect, useState, useRef } from "react";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import HeaderwTitle from "../../Components/HeaderwTitle";
import CustomButton from "../../Components/CustomButton";
import InputwTitle from "../../Components/InputwTitle";
import { MultiSelect } from 'react-native-element-dropdown';
import { pick, keepLocalCopy, types } from '@react-native-documents/picker';
import { WebView } from 'react-native-webview';
import LinearGradient from "react-native-linear-gradient";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import InputWithDropdown from "../../Components/InputWithDropdown";
import { Calendar } from "react-native-calendars";
import APIS from "../../lib/API";
import MaterialIcons from "react-native-vector-icons/MaterialIcons"

import DateTimePicker from '@react-native-community/datetimepicker';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Location from "../../Components/Location";
const CreateTask = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  const [attachments, setAttachments] = useState([]);

  // Form states
  // const [taskTitle, setTaskTitle] = useState("");
  const [taskType, setTaskType] = useState([]);
  const [manager, setManager] = useState([]);
  const [project, setProject] = useState([]);
  const [resources, setResources] = useState([]);   // all resources
const [selectedResource, setSelectedResource] = useState(null);
  const [description, setDescription] = useState("");

   const [selectedAddress, setSelectedAddress] = useState('');
    const [mapModalVisible, setMapModalVisible] = useState(false);
const [selectedCoords, setSelectedCoords] = useState(null);

  const [loading, setLoading] = useState(false);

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
const toSlug = (str = "") =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

   const [loadingResources, setLoadingResources] = useState(false);

const GetResources = async (selectedProject) => {
  if (!selectedProject?.slug) return;

  try {
    setLoadingResources(true);
    setResources([]);

    const response = await fetch(`${APIS.resourcesData}/${selectedProject.slug}`);
    console.warn("📡 Response Status:", response.status);

    const rawText = await response.text();
    console.warn("📜 Raw Response Text:", rawText);

    const data = JSON.parse(rawText);
    console.warn("✅ Parsed JSON:", data);

    let resourceArray = [];

    if (Array.isArray(data)) {
      if (data.length && data[0].id && data[0].name) {
        // ✅ Shape: [{id:113, name:"John"}]
        resourceArray = data.map((item, index) => ({
          id: item.id.toString(),
          label: item.name,
          _index: index,
        }));
      } else {
        // ✅ Shape: [{113: "John"}]
        resourceArray = data.map((item, index) => {
          const [id, label] = Object.entries(item)[0];
          return { id, label, _index: index };
        });
      }
    }

    console.warn("🎯 Final Resource Array:", resourceArray);
    setResources(resourceArray);
  } catch (error) {
    console.warn("❌ Error fetching resources:", error);
  } finally {
    setLoadingResources(false);
  }
};


  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
    setCalendarVisible(false);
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

   useEffect ( () =>  {
    console.warn('UserToken', global.UserToken)
   })
const Tasks = async () => {
  console.warn("📌 Submitting with values:");
  console.warn("address", selectedAddress);
  console.warn("TaskType ID:", selectedtype?.id);
  console.warn("Manager ID:", selectedmanager?.id);
  console.warn("Project ID:", selectedProject?.id);
  console.warn("Resource ID:", resources?.id); 
  console.warn("Date:", selectedDate);
  console.warn('Start', formatTime(startTime)+ ":00" );
  console.warn('End', formatTime(endTime)+ ":00");
  console.warn("Description:", description);
  console.warn("attachments", attachments)
  if (
    !selectedAddress ||
    !selectedtype?.id ||
    !selectedmanager?.id ||
    !selectedProject?.id ||
    !selectedResource?.id || 
    !selectedDate ||
    !startTime||
    !endTime||
    !description||
    !attachments
  ) {
    Alert.alert("Error", "All fields are required.");
    return;
  }

  try {
    let formData = new FormData();
    formData.append("address", selectedAddress || "");
    formData.append("task_list_id", selectedtype.id);
    formData.append("manager_id", selectedmanager.id);
    // formData.append("project_id", selectedProject.id);
    formData.append("project_resource_id", selectedResource.id);
    formData.append("assigned_date", selectedDate);
    formData.append('start_time', formatTime(startTime)+ ":00");
    formData.append('end_time', formatTime(endTime)+ ":00");
    formData.append("description", description);
    // formData.append("company_id", 1);
    formData.append("status", 1);
    // formData.append("is_active", 1);
     if (attachments?.length > 0) {
      attachments
        .filter(file => file?.uri)
        .forEach((file, i) => {
          const isPdf = file.name?.toLowerCase().endsWith(".pdf");
          formData.append(`files[]`, {
            uri: file.uri,
            type: isPdf ? "application/pdf" : "image/jpeg",
            name: file.name || `file_${i}.${isPdf ? "pdf" : "jpg"}`,
          });
        });
    }


   const response = await fetch(APIS.tasks, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${global.UserToken}`,
    Accept: "application/json",   // ✅ force JSON response
  },
  body: formData,
});

// Debug raw response
const text = await response.text();
console.warn("📥 Raw Response:", text);

let result;
try {
  result = JSON.parse(text);  // try parsing
} catch (e) {
  console.warn("❌ Response is not JSON. Maybe HTML error page.");
  Alert.alert("Error", "Server returned invalid response. Check token or API URL.");
  return;
}


    if (response.ok && result.status) {
      setModalVisible(true);
    } else {
      Alert.alert("Error", JSON.stringify(result.errors || result.message));
    }
  } catch (error) {
    console.warn("❌ Error:", error);
    Alert.alert("Error", "Failed to create task");
  }
};
 const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const formatTime = (date) => {
    if (!date) return 'Select Time';
    let hours = date.getHours();
    let minutes = date.getMinutes();
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}`;
  };
    const [selectedtype, setSelectedType] = useState(null);
   const GetTypes = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.tasktype,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Type:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setTaskType(formatted);
      } else {
        setTaskType([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetTypes();
  }, []);

   const [selectedmanager, setSelectedManager] = useState(null);
   const GetManagers = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.taskmanagers,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Type:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setManager(formatted);
      } else {
        setManager([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetManagers();
  }, []);

   const [selectedProject, setSelectedProject] = useState(null);
   console.warn("🌀 Render CreateTask, selectedProject =", selectedProject);
   console.warn('Project Slug', selectedProject?.slug);

  const GetProjects = async () => {
  try {
    setLoading(true);
    const response = await fetch(APIS.dropdownprojects, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${global.UserToken}`,
        Accept: "application/json",
      },
    });
    const result = await response.json();
    console.warn("✅ API Response Projects:", result);

    if (result) {
      // Convert { "2": "Engineering App" } → [{ id: "2", label: "Engineering App", slug: "engineering-app" }]
      const formatted = Object.entries(result).map(([id, label]) => {
        const slug = toSlug(label); // 🔥 generate slug from label
        return { id, label, slug };
      });
      setProject(formatted);
    } else {
      setProject([]);
    }
  } catch (error) {
    console.warn("❌ Error fetching projects:", error);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    GetProjects();
  }, []);




  return (
    <View style={{ flex: 1, padding: 20, alignItems: "center" }}>
      <View style={{ width: wp("90%") }}>
        <HeaderwTitle title={"Create New Task"} />
      </View>

      <ScrollView>
        <View style={styles.container}>
          {/* Task Title */}
          {/* <InputwTitle
            title={"Task Title"}
            placeholder={"Pipe installation"}
            value={taskTitle}
            onChangeText={setTaskTitle}
            icon={
              <Image
                source={require("../../Asesst/task1.png")}
                style={{ width: wp("5.3%"), height: hp("2.2%") }}
              />
            }
          /> */}
          {/* Task Type */}
          <InputWithDropdown
            title={"Task Type"}
            placeholder={"Select Task Type"}
            icon={
              <Image
                source={require("../../Asesst/task2.png")}
                style={{ width: wp("5.3%"), height: hp("2.45%") }}
              />
            }
            item={taskType}
            onSelect={(item) => setSelectedType(item)} // ✅ full object
          />

          {/* Manager */}
          <InputWithDropdown
            title={"Task Manager"}
            placeholder={"Select Manager"}
            icon={
              <Image
                source={require("../../Asesst/Manager.png")}
                style={{ width: wp("5.3%"), height: hp("2.55%") }}
              />
            }
            item={manager}
            onSelect={(item) => setSelectedManager(item)} // ✅ full object
          />

          {/* Project */}
          <InputWithDropdown
  title={"Project Name"}
  placeholder={"Select Project"}
  icon={
    <Image
      source={require("../../Asesst/Project3.png")}
      style={{ width: wp("5.3%"), height: hp("2.98%") }}
    />
  }
  item={project}
  onSelect={(item) => {
    console.warn("📌 Project selected:", item);
    setSelectedProject(item);       // save project
    GetResources(item);             // 🔥 fetch immediately
  }} 
/>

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

          {/* Date Picker */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: wp("95%"),
            }}
          >
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 10,
                }}
              >
                <MaterialCommunityIcons
                  name="calendar-month-outline"
                  size={20}
                  color="black"
                />
                <Text style={styles.sectionTitle}>Task Date</Text>
              </View>
              <View
                style={[
                  styles.textInput,
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: wp("80%"),
                  },
                ]}
              >
                <TouchableOpacity onPress={() => setCalendarVisible(true)}>
                  <MaterialCommunityIcons
                    name="calendar-month-outline"
                    size={24}
                    color="black"
                  />
                </TouchableOpacity>
                <TextInput
                  placeholder="Select Date"
                  placeholderTextColor="#00000080"
                  style={{ flex: 1, marginLeft: 10, color: "black" }}
                  value={selectedDate}
                  editable={false}
                />
              </View>
            </View>
          </View>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', width: wp('80%')}}>
      {/* Start Time */}
      <View>
        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 10}}>
          <AntDesign name="clockcircleo" size={20} color="black" />
          <Text style={styles.sectionTitle}>Start Time</Text>
        </View>

        <TouchableOpacity
          onPress={() => setShowStart(true)}
          style={{
            width: wp('35%'),
            backgroundColor: '#F2F2F2',
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            marginTop: 10,
          }}>
          <Text style={{color: startTime ? '#000' : '#00000080'}}>
            {formatTime(startTime)}
          </Text>
        </TouchableOpacity>

        {showStart && (
          <DateTimePicker
            value={startTime || new Date()}
            mode="time"
            is24Hour={true}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
              setShowStart(false);
              if (selectedDate) setStartTime(selectedDate);
            }}
          />
        )}
      </View>

      {/* End Time */}
      <View>
        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 10}}>
          <AntDesign name="clockcircleo" size={20} color="black" />
          <Text style={styles.sectionTitle}>End Time</Text>
        </View>

        <TouchableOpacity
          onPress={() => setShowEnd(true)}
          style={{
            width: wp('35%'),
            backgroundColor: '#F2F2F2',
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            marginTop: 10,
          }}>
          <Text style={{color: endTime ? '#000' : '#00000080'}}>
            {formatTime(endTime)}
          </Text>
        </TouchableOpacity>

        {showEnd && (
          <DateTimePicker
            value={endTime || new Date()}
            mode="time"
            is24Hour={true}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
              setShowEnd(false);
              if (selectedDate) setEndTime(selectedDate);
            }}
          />
        )}
      </View>
    </View> 
{/* Resource */}
<InputWithDropdown
  title="Resource Name"
  placeholder={
    loadingResources 
      ? "Loading resources..." 
      : resources.length === 0 
        ? "No resources found"
        : "Select Resource"
  }
  icon={
    <Image
      source={require("../../Asesst/task3.png")}
      style={{ width: wp("5.3%"), height: hp("2.55%") }}
    />
  }
  item={resources}
  onSelect={(item) => {
    console.warn("✅ Selected Resource:", item);
    setSelectedResource(item);
  }} 
/>


{/* <View style={{ marginTop: 15 }}>
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <Image
      source={require("../../Asesst/task3.png")}
      style={{ width: wp("5.3%"), height: hp("2.55%") }}
    />
    <Text style={styles.sectionTitle}>Assign To</Text>
  </View>

  <MultiSelect
  style={styles.dropdown}
  containerStyle={styles.dropdownContainer}
  placeholderStyle={styles.placeholderStyle}
  selectedTextStyle={styles.selectedTextStyle}
  itemContainerStyle={styles.itemContainerStyle}
  itemTextStyle={styles.itemTextStyle}
  inputSearchStyle={{ color: 'black' }}
  selectedStyle={styles.selectedStyle}  // ✅ for selected tags
  iconStyle={{ tintColor: 'black' }}
  data={resource}                // [{ id, label }]
  labelField="label"
  valueField="id"
  placeholder="Select Resources"
  value={selectedResources}       // array of ids
  onChange={item => {
    setSelectedResources(item);   // ✅ item is array of ids
  }}
  renderRightIcon={() => (
    <MaterialIcons name="arrow-drop-down" size={24} color="black" />
  )}
  maxHeight={hp('25%')}
  showsVerticalScrollIndicator={false}
/>
</View> */}

          {/* Description */}
          <View>
            <View
              style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}
            >
              <Image
                source={require("../../Asesst/task4.png")}
                style={{ width: wp("3.7%"), height: hp("2.54%") }}
              />
              <Text style={styles.sectionTitle}>Description</Text>
            </View>
            <TextInput
              placeholder="Construction of a four-story commercial office building..."
              placeholderTextColor={"#00000080"}
              style={styles.textArea}
              multiline={true}
              value={description}
              onChangeText={setDescription}
            />
          </View>
          <Text style={{color:'black'}}>Upload Attachments</Text>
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
        </View>

        {/* Save Button */}
        <View style={styles.button}>
          <CustomButton name={"Save"} onPress={Tasks} />
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalWrapper3}>
          <View style={styles.modalContent3}>
            <Image
              source={require("../../Asesst/Congrates.png")}
              style={styles.img}
            />
            <Text style={styles.modalTitle1}>
              You have successfully created a new task
            </Text>
            <LinearGradient
              colors={["#32546E", "#326E9C"]}
              start={{ x: 1, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.closeButton6}
            >
              <TouchableOpacity
                onPress={() => {
                  setModalVisible(false);
                  navigation.goBack();
                }}
              >
                <Text style={styles.closeButtonText1}>Done</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>

      {/* Calendar Modal */}
      <Modal visible={calendarVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={handleDayPress}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  marked: true,
                  selectedColor: "#00adf5",
                },
              }}
            />
            <TouchableOpacity
              onPress={() => setCalendarVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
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

    </View>
  );
};

export default CreateTask;



const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:600,
        // height:hp('99.3%'),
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
       fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
    marginLeft: 10,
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
        marginTop:10,
        alignSelf:'center'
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
  closeButton6: {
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
  //  textInput: {
  //   borderWidth: 1,
  //   borderColor: '#ccc',
  //   paddingHorizontal: 10,
  //   paddingVertical: 12,
  //   borderRadius: 5,
  // },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '90%',
  },
  closeButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'blue',
    fontSize: 16,
  },
dropdown: {
  backgroundColor: '#F2F2F2',
  marginVertical: 10,
  borderRadius: 10,
  paddingHorizontal: 15,
  width: wp('80%'),
  height: hp('5.9%'),
  alignSelf: 'center',
  justifyContent: 'center',
},
dropdownContainer: {
  borderRadius: 10,
},
selectedTextStyle: {
  fontSize: hp('1.5%'),
  color: 'black',
  fontFamily: 'Manrope',
},
placeholderStyle: {
  fontSize: hp('1.5%'),
  color: '#00000080',
  fontFamily: 'Manrope',
},
itemContainerStyle: {
  paddingVertical: 5,
},
itemTextStyle: {
  color: 'black',
  fontSize: hp('1.5%'),
  fontFamily: 'Manrope',
},
selectedStyle: {
  backgroundColor: '#E0E0E0',
  borderRadius: 8,
  paddingHorizontal: 10,
  margin: 2,
},
uploadBox: {
    // width: '100%',
    width: wp('80%'),
    // height: 140,
height: hp('18%'),
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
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
})