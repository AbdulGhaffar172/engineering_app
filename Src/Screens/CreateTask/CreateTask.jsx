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
import LinearGradient from "react-native-linear-gradient";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import InputWithDropdown from "../../Components/InputWithDropdown";
import { Calendar } from "react-native-calendars";
import APIS from "../../lib/API";

const CreateTask = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  // Form states
  const [taskTitle, setTaskTitle] = useState("");
  const [taskType, setTaskType] = useState(null);
  const [manager, setManager] = useState(null);
  const [project, setProject] = useState(null);
  const [resource, setResource] = useState(null);
  const [description, setDescription] = useState("");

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
  const Resource = [
    { label: "John", value: "John", id: 1 },
    { label: "Roger", value: "Roger", id: 2 },
    { label: "Ghaffar", value: "Ghaffar", id: 4 },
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
  console.warn("TaskTitle:", taskTitle || "(empty)");
  console.warn("TaskType ID:", taskType?.id || "(none)");
  console.warn("Manager ID:", manager?.id || "(none)");
  console.warn("Project ID:", project?.id || "(none)");
  console.warn("Resource ID:", resource?.id || "(none)");
  console.warn("Date:", selectedDate || "(empty)");
  console.warn("Description:", description || "(empty)");
  
  if (
    !taskTitle ||
    !taskType?.id ||
    !manager?.id ||
    !project?.id ||
    !resource?.id ||
    !selectedDate ||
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
    formData.append("project_resource_id", resource.id);
    formData.append("assigned_date", selectedDate);
    formData.append("description", description);
    formData.append("company_id", 1); // 🔑 Replace with actual company_id if dynamic
    formData.append("status", 1);
    formData.append("is_active", 1);

    

    const response = await fetch(APIS.tasks, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${global.UserToken}`,
      },
      body: formData,
    });

    const result = await response.json();
    console.warn("✅ API Response:", result);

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
                    width: wp("60%"),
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

          {/* Resource */}
          <InputWithDropdown
            title={"Assign To"}
            placeholder={"Select Resource"}
            icon={
              <Image
                source={require("../../Asesst/task3.png")}
                style={{ width: wp("5.3%"), height: hp("2.55%") }}
              />
            }
            item={Resource}
            onSelect={(item) => setResource(item)} // ✅ full object
          />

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
        height:hp('94.3%'),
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
        // fontSize: 14,
        fontSize:hp('1.75%'),
        fontWeight: '500',
        marginLeft: 10,
        color: 'black',
        fontFamily: 'Manrope',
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

})