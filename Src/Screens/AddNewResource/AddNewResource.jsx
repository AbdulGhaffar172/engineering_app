import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Modal, 
  TouchableOpacity, 
  ScrollView, 
  Alert 
} from 'react-native';
import React, { useState, useEffect } from 'react';
import HeaderwTitle from '../../Components/HeaderwTitle';
import InputwTitle from '../../Components/InputwTitle';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Button from '../../Components/Button';
import LinearGradient from 'react-native-linear-gradient';
import InputWithDropdown from '../../Components/InputWithDropdown';
import { pick, keepLocalCopy, types } from "@react-native-documents/picker";
import APIS from '../../lib/API';

const AddNewResource = ({ navigation, route }) => {
  const editResource = route.params?.resource || null;

  const [attachment, setAttachment] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [role, setRole] = useState([]);
  const [pto, setPto] = useState([]);
  const [designation, setDesignation] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
    const [loading, setLoading] = useState(false)
     const [selectedrole, setSelectedRole] = useState(null);
   const GetRoles = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.role,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Role:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setRole(formatted);
      } else {
        setRole([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetRoles();
  }, []);
  const [selectedpto, setSelectedPTO] = useState(null);
   const GetPto = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.pto,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Pto:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setPto(formatted);
      } else {
        setPto([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetPto();
  }, []);


  const [selectedDesignation , setSelectedDesignation] = useState(null);
   const GetDesignation = async () => {
    try {
      setLoading(true);
      const response = await fetch(APIS.designations,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });
      const result = await response.json();
      console.warn("✅ API Response Designation:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setDesignation(formatted);
      } else {
        setDesignation([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetDesignation();
  }, []);



  // prefill on edit
  useEffect(() => {
    if (editResource) {
      setName(editResource.name || "Not Provided");
      setEmail(editResource.email || "Not Provided");
      setPhone(editResource.phone || "Not Provided");
      setDate(editResource.extra_attributes?.joined_date || "Not Provided");

      setSelectedRole(
        editResource.extra_attributes?.role
          ? { label: editResource.extra_attributes.role, value: editResource.extra_attributes.role }
          : null
      );
      setSelectedPTO(
        editResource.extra_attributes?.pto
          ? { label: editResource.extra_attributes.pto, value: editResource.extra_attributes.pto }
          : null
      );
      setDesignation(
        editResource.extra_attributes?.designation
          ? { label: editResource.extra_attributes.designation, value: editResource.extra_attributes.designation }
          : null
      );

      if (editResource.image_url) {
        setAttachment({ uri: editResource.image_url });
      }
    }
  }, [editResource]);

  const Resource = async () => {
  if (!name.trim()) return Alert.alert("Validation Error", "Please enter resource name");
  if (!phone.trim()) return Alert.alert("Validation Error", "Please enter phone number");
  if (!email.trim()) return Alert.alert("Validation Error", "Please enter email");
  if (!selectedrole) return Alert.alert("Validation Error", "Please select role");
  if (!selectedpto) return Alert.alert("Validation Error", "Please select PTO");
  if (!selectedDesignation) return Alert.alert("Validation Error", "Please select designation");
  if (!date.trim()) return Alert.alert("Validation Error", "Please enter the joining date");

  try {
    // ✅ Create FormData instead of JSON
    const formData = new FormData();
    formData.append("name", name === "Not Provided" ? "" : name);
    formData.append("email", email === "Not Provided" ? "" : email);
    formData.append("phone", phone === "Not Provided" ? "" : phone);

    formData.append("extra_attributes[pto]", selectedpto?.id || "");
    formData.append("extra_attributes[role]", selectedrole?.id || "");
    formData.append("extra_attributes[designation]", selectedDesignation?.id || "");
    formData.append("extra_attributes[joined_date]", date === "Not Provided" ? "" : date);

    // ✅ attach image if exists
    if (attachment?.uri) {
      formData.append("image_url", {
        uri: attachment.uri,
        type: "image/jpeg", // or detect type dynamically
        name: attachment.name || "profile.jpg",
      });
    }

    const url = editResource 
      ? `${APIS.resources}/${editResource.slug}` 
      : APIS.resources;

    const method = editResource ? "PUT" : "POST";

    console.log("📤 Sending FormData:", formData);

    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${global.UserToken}`,
        Accept: "application/json",
      },
      body: formData,
    });

    const text = await response.text();
    console.log("📥 Raw response:", text);

    let result;
    try {
      result = JSON.parse(text);
    } catch (err) {
      console.error("⚠️ Response was not JSON:", text);
      return Alert.alert("Server Error", "Unexpected response:\n" + text);
    }

    if (response.ok && result?.data) {
      setModalVisible(true);
    } else {
      console.warn("⚠️ API Error:", result);
      Alert.alert("⚠️ Failed", result.message || "Unexpected response format");
    }
  } catch (error) {
    console.error("❌ Error:", error);
    Alert.alert("Error", "Something went wrong!");
  }
};


  const pickDocument = async () => {
    try {
      const [file] = await pick({
        allowMultiSelection: false,
        type: [types.images],
      });

      if (!file || !file.uri) return;

      const fileName =
        file.name?.trim() ||
        file.fileName?.trim() ||
        file.uri.split("/").pop() ||
        "Document";

      const [localCopy] = await keepLocalCopy({
        files: [{ uri: file.uri, fileName }],
        destination: "cachesDirectory",
      });

      const localUri = localCopy?.localUri || localCopy?.uri;
      if (!localUri) return;

      setAttachment({ uri: localUri, name: fileName });
    } catch (err) {
      if (err.name === "USER_CANCELED") return;
      console.error("❌ Picker error:", err);
    }
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}>
      <HeaderwTitle title={editResource ? "Edit Resource" : "Add New Resource"} />
      <ScrollView style={{ marginTop: 20, backgroundColor: "white", borderRadius: 20, paddingHorizontal: 20, paddingBottom: 20 }}>
        <InputwTitle title="Resource Name" placeholder="Enter Name" value={name} onChangeText={setName}
          icon={<Image source={require("../../Asesst/Client.png")} style={styles.image} />} />
        <InputwTitle title="E-mail" placeholder="Enter Email" value={email} onChangeText={setEmail}
          icon={<Image source={require("../../Asesst/Email.png")} style={styles.img1} />} />
        <InputwTitle title="Contact Number" placeholder="Enter Phone Number" value={phone} onChangeText={setPhone}
          icon={<Image source={require("../../Asesst/Phone.png")} style={styles.img2} />} />
        <InputwTitle title="Join Date" placeholder="Enter Date" value={date} onChangeText={setDate}
          icon={<Image source={require("../../Asesst/Calender.png")} style={styles.image} />} />

       <InputWithDropdown
  icon={<Image source={require("../../Asesst/role.png")} style={styles.img2} />}
  title="Role"
  placeholder={
    editResource
      ? role?.label || "Not Provided"
      : "Select Role"
  }
  item={role}
  onSelect={setSelectedRole}
/>

<InputWithDropdown
  icon={<Image source={require("../../Asesst/Unit.png")} style={styles.image} />}
  title="PTO"
  placeholder={
    editResource
      ? pto?.label || "Not Provided"
      : "Select PTO"
  }
  item={pto}
  onSelect={setSelectedPTO}
/>

<InputWithDropdown
  icon={<Image source={require("../../Asesst/Service.png")} style={styles.image} />}
  title="Designation"
  placeholder={
    editResource
      ? designation?.label || "Not Provided"
      : "Select Designation"
  }
  item={designation}
  onSelect={setSelectedDesignation}
/>


        <View style={{ marginTop: 15 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image source={require("../../Asesst/Description.png")} style={{ width: wp("3.7%"), height: hp("2.54%"), marginRight: 10 }} />
            <Text style={styles.sectionTitle1}>Upload Profile</Text>
          </View>
         <TouchableOpacity
    onPress={pickDocument}
    activeOpacity={0.8}
    disabled={editResource && !attachment} // optional: disable pick if you want
  >
    <View style={styles.uploadContainer}>
      {attachment?.uri ? (
  <Image
    source={{ uri: attachment.uri }}
    style={styles.previewImage}
    resizeMode="contain"
  />
) : editResource ? (
  <Text style={{ color: "#666", fontSize: 14 }}>Not Provided</Text>
) : (
  <View style={styles.innerBox}>
    <Image
      source={require("../../Asesst/Upload.png")}
      style={styles.icon}
      resizeMode="contain"
    />
    <Text style={styles.label}>Drop your profile here</Text>
  </View>
)}

    </View>
  </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button title={editResource ? "Update" : "Save"} onPress={Resource} />
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalWrapper3}>
          <View style={styles.modalContent3}>
            <Image source={require("../../Asesst/Congrates.png")} style={styles.img} />
            <Text style={styles.modalTitle1}>
              {editResource ? "You have successfully updated the resource" : "You have successfully created a new resource"}
            </Text>
            <LinearGradient colors={["#32546E", "#326E9C"]} start={{ x: 1, y: 0 }} end={{ x: 1, y: 1 }} style={styles.closeButton1}>
              <TouchableOpacity onPress={() => { setModalVisible(false); navigation.goBack(); }}>
                <Text style={styles.closeButtonText1}>Done</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default AddNewResource;


const styles = StyleSheet.create({
    image:{
        // width:20,
        // height:20,
        width: wp ('5.5%'),
        height: hp ('2.7%'),
    },
    img1:{
        // width:20,
        // height:15,
        width: wp ('5.5%'),
        height: hp ('1.95%'),
    },
    img2:{
        // width:15,
        // height:20,
        width: wp ('4.2%'),
        height: hp ('2.6%'),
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
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
    // height: 100,
    height: hp('10.54%'),
    textAlignVertical: 'top',
    color: 'black',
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
  buttonContainer: {
    // width: 146, 
    width: wp('39%'),
    alignSelf:'center', 
    // height:46,
    // height: hp('20%'),
},
uploadContainer: {
    width: wp("80%"),
    alignSelf: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingVertical: hp("4%"),
    paddingHorizontal: wp("5%"),
    marginBottom: hp("2%"),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  innerBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: wp("10%"),
    height: wp("10%"),
    marginBottom: hp("1%"),
  },
  label: {
    color: "#000",
    fontSize: hp("1.8%"),
    fontFamily: "Manrope-Medium",
  },
  previewImage: {
    width: wp("100%"),
    height: hp("15%"),
    borderRadius: 10,
    alignSelf: "center",
  },
  imag1: {
    width: wp("70%"),
    height: hp("12%"),
    borderRadius: 10,
  },
    
})