import { StyleSheet, Text, View, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../../../Components/CustomHeader';
import ProjectList from '../../../Components/ProjectList';
import Plus from '../../../Components/Plus';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import APIS from '../../../lib/API';

const UserTasks = () => {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetTasks = async () => {
    try {
      const response = await fetch(APIS.tasks, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ Tasks API Response:", result);

      if (result?.data) {
        setTasks(result.data);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
  useCallback(() => {
    GetTasks();  // 🔄 fetch whenever screen is focused
  }, [])
);

  const recentlyViewed = tasks.slice(0, 2);

  return (
    <View style={{
      flex: 1,
      paddingHorizontal: wp('5%'),
      paddingVertical: hp('2.5%')
    }}>
      <CustomHeader />

      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Tasks List</Text>
          <Text style={styles.text1}>Recently Viewed</Text>

          {/* Recently Viewed */}
          <View style={{ marginTop: 10 }}>
            {loading ? (
              <ActivityIndicator size="small" color="#7B61FF" style={{ marginVertical: 20 }} />
            ) : (
              <ScrollView
                style={{ height: hp('18.54%') }}
                showsVerticalScrollIndicator={false}
              >
                {recentlyViewed.map((item) => (
                  <ProjectList
                    onPress={() => navigation.navigate('UserTaskDetails', { item })}
                    key={item.id}
                    colors={item.colors || ['#B8A1F5', '#E6DBFB']}
                    image={item.image_url || require('../../../Asesst/yield.png')}
                    title={item.title}
                    subtitle={item.description || "N/A"}
                    containerColor={item.containerColor || "#F8F3FF"}
                  />
                ))}
              </ScrollView>
            )}

            {/* All Tasks */}
            <Text style={{
              marginBottom: 15,
              color: 'black',
              fontFamily: 'Manrope',
              fontSize: wp('3.1%'),
              marginTop: 5
            }}>
              All Tasks
            </Text>

            {loading ? (
              <ActivityIndicator size="large" color="#7B61FF" style={{ marginVertical: 20 }} />
            ) : (
              <ScrollView
                style={{ height: hp('34%') }}
                showsVerticalScrollIndicator={false}
              >
                <FlatList
                  data={tasks}
                  keyExtractor={(item) => item.id.toString()}
                  showsVerticalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <ProjectList
                      onPress={() => navigation.navigate('UserTaskDetails', { item })}
                      colors={item.colors || ['#8EC7FC', '#D0E9FF']}
                      image={item.image_url || require('../../../Asesst/covers.png')}
                      title={item.title}
                      subtitle={item.description || "N/A"}
                      containerColor={item.containerColor || "#F1F8FF"}
                    />
                  )}
                />
              </ScrollView>
            )}
          </View>
        </View>
        
        {/* Floating Plus Button */}
        {/* <View style={styles.pluscontainer}>
          <Plus onPress={() => navigation.navigate('CreateTask')} />
        </View> */}
      </View>
    </View>
  );
};

export default UserTasks;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('90%'),
    // height:600,
    height: hp('74%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 1,
  },
  textContainer: {
    // marginTop: 5,
  },
  text: {
    fontWeight: '500',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    marginBottom: 10,
    color: 'black',
  },
  text1: {
    fontWeight: '400',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    marginBottom: 10,
    color: 'black',
  },
  pluscontainer: {
    // width: 40,
    width: wp('10.2%'),
    // height: 40,
    height: hp('5%'),
    position: 'absolute',
    bottom: 10,
    right: 15,
  },
});