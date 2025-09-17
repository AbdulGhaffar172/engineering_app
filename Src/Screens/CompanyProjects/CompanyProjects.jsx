import { StyleSheet, Text, View, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import HeaderwTitle from '../../Components/HeaderwTitle';
import ProjectList from '../../Components/ProjectList';
import Plus from '../../Components/Plus';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import APIS from '../../lib/API';

const CompanyProjects = ({ route }) => {
  const { slug, name } = route.params; // 👈 also get company name
  const navigation = useNavigation();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${APIS.companies}/${slug}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ Companies:", result);

      if (result?.data?.projects) {
        setProjects(Array.isArray(result.data.projects) ? result.data.projects : []);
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
      GetProjects();
    }, [slug])
  );

  // take first 2 projects as recently viewed
  const recentlyViewed = projects.slice(0, 2);

  // 🔄 Status-based config
  const getProjectConfig = (item) => {
    switch (item?.status?.toLowerCase()) {
      case "new":
        return {
          subtitle: "New Project",
          colors: ["#B8A1F5", "#E6DBFB", "#AE94F4"],
          containerColor: "#F8F3FF",
        };
      case "completed":
        return {
          subtitle: "Completed",
          colors: ["#8EC7FC", "#D0E9FF", "#8EC7FC"],
          containerColor: "#F1F8FF",
        };
      case "cancel":
        return {
          subtitle: "Cancelled",
          colors: ["#F8CC88", "#FFEED6", "#F8CC88"],
          containerColor: "#FFF5E7",
        };
      case "pending":
        return {
          subtitle: "Pending",
          colors: ["#FA8B9F", "#FFDDEB", "#FA8B9F"],
          containerColor: "#FFF3FC",
        };
      default:
        return {
          subtitle: "Unknown",
          colors: ["#CCCCCC", "#EEEEEE"],
          containerColor: "#F5F5F5",
        };
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={name} />

      <View style={styles.container}>
        <View style={styles.textContainer}>
          {/* Recently Viewed */}
          <Text style={styles.text1}>Recently Projects</Text>
          {loading ? (
            <ActivityIndicator size="small" color="#7B61FF" style={{ marginVertical: 20 }} />
          ) : recentlyViewed.length === 0 ? (
            <Text style={styles.noProjectsText}>{name} has no projects</Text>
          ) : (
            <ScrollView style={{ height: hp('18.54%') }} showsVerticalScrollIndicator={false}>
              {recentlyViewed.map((item) => {
                const { subtitle, colors, containerColor } = getProjectConfig(item);
                return (
                  <ProjectList
                    onPress={() => navigation.navigate('ProjectDetails')}
                    key={item.id}
                    colors={colors}
                    image={item.image_url || require('../../Asesst/LBR.png')}
                    title={item.title}
                    subtitle={subtitle}
                    containerColor={containerColor}
                  />
                );
              })}
            </ScrollView>
          )}

          {/* All Projects */}
          <Text style={styles.text1}>All Projects</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#7B61FF" style={{ marginVertical: 20 }} />
          ) : projects.length === 0 ? (
            <Text style={styles.noProjectsText}>{name} has no projects</Text>
          ) : (
            <FlatList
              data={projects}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              style={{ height: hp('43.54%') }}
              renderItem={({ item }) => {
                const { subtitle, colors, containerColor } = getProjectConfig(item);
                return (
                  <ProjectList
                    onPress={() => navigation.navigate('ProjectDetails')}
                    colors={colors}
                    image={item.image_url || require('../../Asesst/covers.png')}
                    title={item.title}
                    subtitle={subtitle}
                    containerColor={containerColor}
                  />
                );
              }}
            />
          )}
        </View>
      </View>

      {/* Floating + button */}
      <View style={styles.pluscontainer}>
        <Plus onPress={() => { navigation.navigate('CreateTask') }} />
      </View>
    </View>
  );
};

export default CompanyProjects;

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
    fontFamily: 'Manrope',
  },
  text1: {
    fontWeight: '400',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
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
   noProjectsText: {
    fontSize: hp('1.8%'),
    color: 'gray',
    fontFamily: 'Manrope',
    textAlign: 'center',
    marginVertical: 10,
  },
});