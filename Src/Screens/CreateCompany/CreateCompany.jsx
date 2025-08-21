import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Image,
  ToastAndroid
} from "react-native";
import React, { useState } from "react";
import HeaderwTitle from "../../Components/HeaderwTitle";
import Button from "../../Components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import InvoiceInput from "../../Components/InvoiceInput";
import { pick, keepLocalCopy, types } from "@react-native-documents/picker";
import InputWithDropdown from "../../Components/InputWithDropdown";
import APIS from "../../lib/API";

const CreateCompany = ({ navigation }) => {
  const [attachment, setAttachment] = useState(null);
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [registration, setRegistration] = useState(null);
  const [web, setWeb] = useState("");

//   const Project = [
//     { label: "Wellfare System", value: "Wellfare System", id: 1 },
//     { label: "Engineering App", value: "Engineering App", id: 2 },
//   ];

const Company = async () => {
  try {
    if (!title.trim()) return Alert.alert("Validation Error", "Please enter client name");
    if (!phone.trim()) return Alert.alert("Validation Error", "Please enter phone number");
    if (!email.trim()) return Alert.alert("Validation Error", "Please enter email");
    if (!address.trim()) return Alert.alert("Validation Error", "Please enter address");
    if (!attachment) return Alert.alert("Validation Error", "Please upload a profile image");

    const formData = new FormData();
    formData.append("name", title);
    formData.append("email", email);
    formData.append("registration_no", registration);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("website", web);
    formData.append("is_active", 1);

    if (attachment) {
      formData.append("image_url", {
        uri: attachment.uri,
        type: "image/jpeg",
        name: attachment.name || "logo.jpg",
      });
    }

    const response = await fetch(APIS.companies, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${global.UserToken}`,
        Accept: "application/json",
      },
      body: formData,
    });

    const result = await response.json();
    console.warn("✅ API Response:", result);

    if (result.data) {
    //   ToastAndroid.BOTTOM("Success", "Company created successfully!");
      navigation.goBack();
    } else {
      console.warn("Error", JSON.stringify(result.errors || result.message));
      Alert.alert("Error", JSON.stringify(result.errors || result.message || "Unknown error"));
    }
  } catch (error) {
    console.warn("❌ Error:", error);
    Alert.alert("Error", "Failed to create client");
  }
};



  const pickDocument = async () => {
    try {
      const [file] = await pick({
        allowMultiSelection: false,
        type: [types.images],
      });

      if (!file || !file.uri) {
        Alert.alert("Error", "No file selected");
        return;
      }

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

      if (!localUri) {
        Alert.alert("Error", "Could not retrieve local file URI");
        return;
      }

      const newAttachment = {
        uri: localUri,
        name: fileName,
        date: `Added ${new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}`,
      };

      setAttachment(newAttachment);
    } catch (err) {
      if (err.name === "USER_CANCELED") return;
      console.error("❌ Picker error:", err);
      Alert.alert("Error", "Failed to pick document");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={"Add Company"} />
      <ScrollView>
        <View>
          <View
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: 20,
              marginTop: 20,
              borderRadius: 20,
            }}
          >
            <InvoiceInput
              title={"Company Name"}
              placeholder={"Prestige Contracting Company"}
              onchange={(text)=> setTitle(text)}
              value={title}
            />
            <InvoiceInput
              title={"Phone Number"}
              placeholder={"(123) 456-7890"}
              onchange={(text) => setPhone(text)}
              value={phone}
            />
            <InvoiceInput
              title={"E-mail"}
              placeholder={"JohnDoe@gmail.com"}
              onchange={(text) =>setEmail(text)}
              value={email}
            />
            <InvoiceInput
              title={"Company Registration Number"}
              placeholder={"1243567576"}
              onchange={(text) =>setRegistration(text)}
              value={registration}
            />
            {/* <InputWithDropdown
              title={"Project Name"}
              placeholder={"Select Project"}
              item={Project}
              onSelect={(item) => setProject(item)} // ✅ full object
            /> */}
            <InvoiceInput
              title={"Address"}
              placeholder={"2250 Westlake Blvd, Austin, TX 78758"}
              onchange={(text) => setAddress(text)}
              value={address}
            />
            <InvoiceInput
              title={"Website"}
              placeholder={"www.fis.com"}
              onchange={(text) =>setWeb(text)}
              value={web}
            />
            <Text style={{ color: "black" }}>Upload a Logo</Text>
            <TouchableOpacity onPress={pickDocument} activeOpacity={0.8}>
              <View style={styles.uploadContainer}>
                {attachment ? (
                  <View style={styles.img}>
                    <Image
                      source={{ uri: attachment.uri }}
                      style={styles.previewImage}
                      resizeMode="contain"
                    />
                  </View>
                ) : (
                  <View style={styles.innerBox}>
                    <Image
                      source={require("../../Asesst/Upload.png")}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                    <Text style={styles.label}>Drop Your files here</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              width: wp("38%"),
              height: hp("5%"),
              alignSelf: "center",
              marginVertical: 20,
            }}
          >
            <Button title={"Save"} onPress={()=>{Company()}} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default CreateCompany;

const styles = StyleSheet.create({
  uploadContainer: {
    width: wp("80%"),
    alignSelf: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingVertical: hp("4%"),
    paddingHorizontal: wp("5%"),
    marginTop: hp("2%"),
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
  img: {
    width: wp("70%"),
    height: hp("12%"),
    borderRadius: 10,
  },
});
