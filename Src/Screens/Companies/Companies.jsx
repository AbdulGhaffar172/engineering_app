import { 
  StyleSheet, 
  Text, 
  TextInput, 
  View, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator // ✅ import
} from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HeaderwTitle from '../../Components/HeaderwTitle';
import CompaniesList from '../../Components/CompaniesList';
import Plus from '../../Components/Plus';
import APIS from '../../lib/API';

const Companies = ({ navigation }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetCompanies = async () => {
    try {
      const response = await fetch(APIS.companies, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${global.UserToken}`, 
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.warn("✅ API Response:", result);

      if (result?.data) {
        setCompanies(result.data); 
      } else {
        setCompanies([]);
      }
    } catch (error) {
      console.warn("❌ Error fetching companies:", error);
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

 useFocusEffect(
  useCallback(() => {
    GetCompanies();  // 🔄 fetch whenever screen is focused
  }, [])
);

  return (
    <View style={{
      flex: 1,
      paddingHorizontal: wp('5%'),
      paddingVertical: hp('2.5%'),
    }}>
      <HeaderwTitle title="Companies list" />

      {/* 🔍 Search bar */}
      <View style={styles.searchcontainer}>
        <TextInput  
          placeholder='Search' 
          placeholderTextColor={'#00000080'} 
          style={styles.searchfield}
        />
        <TouchableOpacity style={styles.searchicon}>
          <AntDesign name="search1" size={20} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <View style={{ height: hp('65%'), justifyContent: "center" }}>
          {loading ? (
            <ActivityIndicator size="large" color="#6C63FF" />  
          ) : (
            <FlatList
              data={companies}
              keyExtractor={(item, index) => item.id?.toString() || index.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <CompaniesList
                  onPress={() => navigation.navigate('CompanyProjects')}
                  colors={item.colors || ['#B8A1F5', '#AE94F4']} 
                  image={item.image_url || require('../../Asesst/resource1.png')} 
                  title={item.name || item.title} 
                  subtitle={item.registration_no || "N/A"}
                  Projectcount={item.projectcount || '0'}
                  containerColor={item.containerColor || '#F8F3FF'}
                />
              )}
              ListEmptyComponent={
                <Text style={{ textAlign: 'center', marginTop: 20 }}>
                  No companies found
                </Text>
              }
            />
          )}
        </View>
      </View>

      {/* ➕ Add company button */}
      <View style={{ alignSelf: 'flex-end' }}>
        <Plus onPress={() => navigation.navigate('CreateCompany')} />
      </View>
    </View>
  )
}

export default Companies;

const styles = StyleSheet.create({
    container: {
    width: wp('90%'),
    // height:560,
    height: hp('70.2%'),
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
  },
  searchcontainer: {
    width: '100%',
    height: hp('6.5%'),
    backgroundColor: '#F3F3F3',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: 15,
    justifyContent:'space-between',
    marginTop:15
  },
  searchicon: {
    position: 'absolute',
    right: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    // height: 40,
    height: hp('5%'),
    // width: 40,
    width: wp('10.2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchfield: {
    // width: '100%',
    width: wp('75%'),
    // height: 40,
    height: hp('5%'),
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    // marginBottom: 15,
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: 'black',
  },

})