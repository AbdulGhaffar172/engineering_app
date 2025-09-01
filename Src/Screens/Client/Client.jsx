import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator, // ✅ import
} from "react-native";
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import HeaderwTitle from "../../Components/HeaderwTitle";
import ClientComponent from "../../Components/ClientComponent";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Plus from "../../Components/Plus";
import APIS from "../../lib/API";

const Client = ({ navigation }) => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetClient = async () => {
    try {
      const response = await fetch(APIS.clients, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ API Response:", result);

      if (result?.data) {
        setClients(result.data);
      } else {
        setClients([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching clients:", error);
    } finally {
      setLoading(false);
    }
  };

useFocusEffect(
  useCallback(() => {
    GetClient();  // 🔄 fetch whenever screen is focused
  }, [])
);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={"Client List"} />

      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Clients List</Text>
        </View>

        <View style={{ height: hp("74%"), justifyContent: "center" }}>
          {loading ? (
            <ActivityIndicator size="large" color="#AE94F4" /> // ✅ spinner instead of text
          ) : (
            <FlatList
              data={clients}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ClientComponent
                  onPress={() =>
                    navigation.navigate("ClientDetails", { client: item })
                  }
                  colors={["#B8A1F5", "#AE94F4"]}
                  image={item.image_url}
                  title={item.name}
                  ranktitle={item.extra_attributes?.designation || "N/A"}
                  subtitle={item.address}
                  containerColor={"#F8F3FF"}
                />
              )}
              ListEmptyComponent={
                <Text style={{ textAlign: "center", marginTop: 20 }}>
                  No clients found
                </Text>
              }
            />
          )}
        </View>
      </View>

      <View style={{ alignSelf: "flex-end" }}>
        <Plus onPress={() => navigation.navigate("CreateClient")} />
      </View>
    </View>
  );
};

export default Client;


const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('90%'),
    // height:670,
    height: hp('82%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 15,
    padding: 20,
    elevation: 1,
  },
  textContainer: {
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    fontWeight: '500',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  
});
