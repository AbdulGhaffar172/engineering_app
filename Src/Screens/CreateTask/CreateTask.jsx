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
import React, { useEffect, useState } from "react";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import HeaderwTitle from "../../Components/HeaderwTitle";
import CustomButton from "../../Components/CustomButton";
import InputwTitle from "../../Components/InputwTitle";
import { MultiSelect } from 'react-native-element-dropdown';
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
const CreateTask = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  // Form states
  const [taskTitle, setTaskTitle] = useState("");
  const [taskType, setTaskType] = useState(null);
  const [manager, setManager] = useState(null);
  const [project, setProject] = useState(null);
  const [resources, setResources] = useState([]);   // all resources
const [selectedResource, setSelectedResource] = useState(null);
  const [description, setDescription] = useState("");


  const [loading, setLoading] = useState(false);

  const GetResources = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.resourcesData, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Services:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setResources(formatted);
      } else {
        setResources([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetResources();
  }, []);

  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
    setCalendarVisible(false);
  };

  // Dropdown data
  const TaskType = [
    { label: "Installation", value: "Installation", id: 1 },
    { label: "Repair", value: "Repair", id: 2 },
    { label: "Inspection", value: "Inspection", id: 3 },
    { label: "Maintenance", value: "Maintenance", id: 4 },
  ];
  const Manager = [
    { label: "John", value: "John", id: 1 },
    { label: "Roger", value: "Roger", id: 2 },
    { label: "Ghaffar", value: "Ghaffar", id: 3 },
  ];
  const Project = [
    { label: "Wellfare System", value: "Wellfare System", id: 1 },
    { label: "Engineering App", value: "Engineering App", id: 2 },
  ];
   useEffect ( () =>  {
    console.warn('UserToken', global.UserToken)
   })
const Tasks = async () => {
  console.warn("📌 Submitting with values:");
  console.warn("TaskTitle:", taskTitle);
  console.warn("TaskType ID:", taskType?.id);
  console.warn("Manager ID:", manager?.id);
  console.warn("Project ID:", project?.id);
  console.warn("Resource ID:", resources?.id); // ✅ now correct
  console.warn("Date:", selectedDate);
  console.warn('Start', formatTime(startTime)+ ":00" );
  console.warn('End', formatTime(endTime)+ ":00");
  console.warn("Description:", description);

  if (
    !taskTitle ||
    !taskType?.id ||
    !manager?.id ||
    !project?.id ||
    !selectedResource?.id || 
    !selectedDate ||
    !startTime||
    !endTime||
    !description
  ) {
    Alert.alert("Error", "All fields are required.");
    return;
  }

  try {
    let formData = new FormData();
    formData.append("title", taskTitle);
    formData.append("type", taskType.id);
    formData.append("manager_id", manager.id);
    formData.append("project_id", project.id);
    formData.append("project_resource_id", selectedResource.id);
    formData.append("assigned_date", selectedDate);
    formData.append('start_time', formatTime(startTime)+ ":00");
    formData.append('end_time', formatTime(endTime)+ ":00");
    formData.append("description", description);
    formData.append("company_id", 1);
    formData.append("status", 1);
    formData.append("is_active", 1);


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

  return (
    <View style={{ flex: 1, padding: 20, alignItems: "center" }}>
      <View style={{ width: wp("90%") }}>
        <HeaderwTitle title={"Create New Task"} />
      </View>

      <ScrollView>
        <View style={styles.container}>
          {/* Task Title */}
          <InputwTitle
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
          />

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
            item={TaskType}
            onSelect={(item) => setTaskType(item)} // ✅ full object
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
            item={Manager}
            onSelect={(item) => setManager(item)} // ✅ full object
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
            item={Project}
            onSelect={(item) => setProject(item)} // ✅ full object
          />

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
            title={"Resource Name"}
            placeholder={"Select Resource"}
            icon={
              <Image
                source={require("../../Asesst/task3.png")}
                style={{ width: wp("5.3%"), height: hp("2.55%") }}
              />
            }
            item={resources}
            onSelect={(item) => setSelectedResource(item)} // ✅ full object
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
              style={styles.closeButton1}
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
})