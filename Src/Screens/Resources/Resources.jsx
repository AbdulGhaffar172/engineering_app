import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  Image,
  Alert,
  ActivityIndicator
} from "react-native";
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import HeaderwTitle from "../../Components/HeaderwTitle";
import ResourcesList from "../../Components/ResourcesList";
import APIS from "../../lib/API"; // ✅ Import API
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Resources = ({ navigation }) => {
  const [resources, setResources] = useState([]); 
  const [modalVisible2, setModalVisible2] = useState(false);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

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
      console.warn("✅ API Response:", result);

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

 useFocusEffect(
  useCallback(() => {
    GetResource();  // 🔄 fetch whenever screen is focused
  }, [])
);

  // ✅ Delete API call
  const handleDeleteResource = async (item) => {
    try {
      const response = await fetch(`${APIS.resources}/${item.slug}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ Delete Response:", result);

      if (response.ok) {
        // Alert.alert("Success", `${item.name} deleted successfully`);
        setResources((prev) => prev.filter((r) => r.id !== item.id)); // remove from list instantly
      } else {
        Alert.alert("Error", result.message || "Failed to delete resource");
      }
    } catch (error) {
      console.warn("❌ Error deleting resource:", error);
      Alert.alert("Error", "Something went wrong while deleting");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={"Resources list"} />
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Resources</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("AddNewResource")}
          >
            <AntDesign name="plus" size={10} color="white" />
            <Text style={styles.text1}>Add New</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
          <ActivityIndicator size='large' color='#8EC7FC'/>
          </View>
        ) : (
          <FlatList
            data={resources}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ResourcesList
                onPress={() => navigation.navigate("Resource", { resource: item })}
                colors={item.colors || ["#8EC7FC", "#8EC7FC"]}
                image={item.image_url}
                title={ item.name}
                subtitle={item.extra_attributes?.designation || "N/A"}
                containerColor={item.containerColor || "#F1F8FF"}
                onEdit={() => navigation.navigate("AddNewResource", { resource: item })}
                onDelete={() =>
                  handleDeleteResource(item)
                }
              />
            )}
            ListEmptyComponent={
              <Text style={{ textAlign: "center", marginTop: 20 }}>
                No resources found
              </Text>
            }
          />
        )}
      </View>

     
    </View>
  );
};

export default Resources;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('90%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    padding: 20,
    elevation: 1,
    flex: 1,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    fontWeight: '500',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    color: 'black',
    fontFamily: 'Manrope',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7CAABB',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },
  text1: {
    marginLeft: 5,
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    color: 'white',
    fontFamily: 'Manrope',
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
});
