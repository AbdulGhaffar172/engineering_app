import { StyleSheet, Text, View, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../../Components/CustomHeader';
import ProjectList from '../../Components/ProjectList';
import Plus from '../../Components/Plus';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import APIS from '../../lib/API';

const Projects = () => {
  const navigation = useNavigation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetProjects = async () => {
    try {
      const response = await fetch(APIS.projects, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ API Response:", result);

      if (result?.data) {
        setProjects(result.data); 
      } else {
        setProjects([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  };

useFocusEffect(
  useCallback(() => {
    GetProjects();  // 🔄 fetch whenever screen is focused
  }, [])
);

  const recentlyViewed = projects.slice(0, 2); // ✅ only 5 items

  return (
    <View style={{
      flex: 1,
      paddingHorizontal: wp('5%'),
      paddingVertical: hp('2.5%')
    }}>
      <CustomHeader />

      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Projects List</Text>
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
                    onPress={() => navigation.navigate('ProjectDetails', { project: item })}
                    key={item.id}
                    colors={item.colors || ['#B8A1F5', '#E6DBFB']} 
                    image={item.image_url || require('../../Asesst/LBR.png')}
                    title={item.title}
                    subtitle={item.description || "N/A"}
                    containerColor={item.containerColor || "#F8F3FF"}
                  />
                ))}
              </ScrollView>
            )}

            {/* All Projects */}
            <Text style={{
              marginBottom: 15,
              color: 'black',
              fontFamily: 'Manrope',
              fontSize: wp('3.1%'),
              marginTop: 5
            }}>
              All Projects
            </Text>

            {loading ? (
              <ActivityIndicator size="large" color="#7B61FF" style={{ marginVertical: 20 }} />
            ) : (
              <ScrollView
                style={{ height: hp('37%') }}
                showsVerticalScrollIndicator={false}
              >
                <FlatList
                  data={projects}
                  keyExtractor={(item) => item.id.toString()}
                  showsVerticalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <ProjectList
                      onPress={() => navigation.navigate('ProjectDetails', { project: item })}
                      colors={item.colors || ['#8EC7FC', '#D0E9FF']}
                      image={item.image_url || require('../../Asesst/covers.png')}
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
      </View>

      <View style={styles.pluscontainer}>
        <Plus onPress={() => navigation.navigate('CreateProject')} />
      </View>
    </View>
  );
};

export default Projects;

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    // height:560,
    height: hp('69.2%'),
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
    fontSize: wp('4.1%'),
    marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text1: {
    fontWeight: '400',
    // fontSize: 12,
    fontSize: wp('3.1%'),
    // marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  pluscontainer: {
    // width: 40,
    width: wp('10.49%'),
    // height: 40,
    height: hp('5.2%'),
    alignSelf: 'flex-end',
    
  },
});