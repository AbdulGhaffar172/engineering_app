import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import React, { useState, useEffect } from "react";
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

const CreateClient = ({ navigation }) => {
  const [attachment, setAttachment] = useState(null);
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState([]);

  const [loading, setLoading] = useState(false);
  const [selectedcompany, setSelectedCompany] = useState(null);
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
      console.warn("✅ API Response Pto:", result);

      if (result) {
        // Convert { "2": "test" } → [{ id: "2", label: "test" }]
        const formatted = Object.entries(result).map(([id, label]) => ({
          id,
          label,
        }));
        setCompany(formatted);
      } else {
        setCompany([]);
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
  



  const Clients = async () => {
  try {
    if (!title.trim() || !phone.trim() || !email.trim() || !address.trim()) {
      return Alert.alert("Validation Error", "All fields are required");
    }

    const formData = new FormData();
    formData.append("name", title);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("company_id", selectedcompany?.id)
    if (attachment) {
      formData.append("image", {
        uri: attachment.uri,
        type: "image/jpeg", // or "image/png" depending on file
        name: attachment.name || "profile.jpg",
      });
    }

    // Debug without entries()
    console.warn("📤 Sending:", {
      name: title,
      email,
      phone,
      address,
      image: attachment?.uri,
    });

    const response = await fetch(APIS.clients, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${global.UserToken}`,
        Accept: "application/json",
      },
      body: formData,
    });

    const result = await response.json();
    console.warn("✅ API Response:", result);

    if (response.ok && result.success) {
      // Alert.alert("Success", result.message || "Client created");
      navigation.goBack();
    } else {
      Alert.alert("Error", JSON.stringify(result.errors || result.message));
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
      <HeaderwTitle title={"Add Client"} />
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
              title={"Client Name"}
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
              title={"Location"}
              placeholder={"2250 Westlake Blvd, Austin, TX 78758"}
              onchange={(text) => setAddress(text)}
              value={address}
            />
           <InputWithDropdown
              title={"Company Name"}
              placeholder={"Select Company"}
              item={company}
              onSelect={(item) => setSelectedCompany(item)} // ✅ full object
            />
            <Text style={{ color: "black" }}>Upload Profile</Text>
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
                    <Text style={styles.label}>Drop Your profiles here</Text>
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
            <Button title={"Save"} onPress={Clients} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default CreateClient;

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
