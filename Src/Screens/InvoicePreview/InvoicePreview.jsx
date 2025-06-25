import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, FlatList, TouchableOpacity, } from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import HeaderwTitle from '../../Components/HeaderwTitle';


const tableData = [
  ['05/02/2025', 'Asphalt Extraction, Graduation', '', '2', '$22.00', '$44.00'],
  ['05/02/2025', 'Densities (minimum 5 per trip)', '', '5', '$32.00', '$160.00'],
  ['05/02/2025', 'Technician', 'A Del Vale', '8', '$22.00', '$176.00'],
  ['05/02/2025', 'Mileage(RT)', '', '50', '$13.00', '$650.00'],
  ['section', 'Engineering & Office Service'],
  ['April', 'Project Engineer', '', '0.5', '$220.00', '$110.00'],
];

const columnWidths = [  wp('18%'), // 70
  wp('18%'), // 70
  wp('13%'), // 50
  wp('8%'),  // 30
  wp('11.5%'), // 45
  wp('13%')  // 50
];


const InvoicePreview = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.subcontainer}>
      <Text style={styles.InvoicesText}>
        Invoice
      </Text>
      <View style={styles.header}>
        <View style={styles.companyInfo}>
            <View style={styles.row1}>
          <Text style={styles.label}>Name: </Text>
          <Text style={styles.value}>Evergreen Developers</Text>
          </View>
        <View style={styles.row1}>
          <Text style={styles.label}>E-mail: </Text>
          <Text style={styles.value}>accounting@idea.com</Text>
          </View>
          <View style={styles.row1}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>Orlando, FL 32818</Text>
          </View>
        </View>

        <View style={styles.companyInfo}>
            <View style={styles.row1}>

          <Text style={styles.label}>Phone number:</Text>
          <Text style={styles.value}>407-885-91776</Text>
          </View>
          <View style={styles.row1}>
          <Text style={styles.label}>Website:</Text>
          <Text style={styles.value}>www.dea.eng.net</Text>
          </View>
          <View style={styles.row1}>

          <Text style={styles.label}>Project No:</Text>
          <Text style={styles.value}>601 N, Hard</Text>
          </View>
        </View>

        <Image
          source={require('../../Asesst/logo.png')} // replace with actual image
          style={styles.logo}
        />
      </View>
       <View style={styles.billSection}>
        <Text style={styles.billText}>Bill to</Text>
        <Text style={styles.billText}>Ship to</Text>
        <Text style={styles.billText}>Invoice</Text>
        <Text style={styles.billText}>25/04/0025</Text>
      </View>
      {/* Merged Bill/Ship/Invoice + Contact Info Section */}
<View style={styles.rowContainer}>
  {/* Row 1 */}
  <View style={styles.row}>
    <Text style={[styles.cell, {
      //  width: 80,
       width: wp('20%'),
        }]}>Prestige Contracting Company</Text>
    <Text style={[styles.cell, { 
      // width: 95,
      width: wp('24%'),

     }]}>DEA Project C024-228</Text>
    <Text style={[styles.cell, { 
      // width: 85,
      width: wp('22%'),
       }]}>DATE:</Text>
    <Text style={[styles.cell, { 
      // width: 80,
      width: wp('20%'),
       }]}>05/02/2025</Text>
  </View>

  {/* Row 2 */}
  <View style={styles.row}>
    <Text style={[styles.cell, { 
        //  width: 80,
       width: wp('20%'),
       }]}>39 1st St</Text>
    <Text style={[styles.cell, { 
      // width: 95,
      width: wp('24%'),

     }]}>The Backyard ocence</Text>
    <Text style={[styles.cell, {
       // width: 85,
      width: wp('22%'),
       }]}>TERMS:</Text>
    <Text style={[styles.cell, {
      // width: 80,
      width: wp('20%'),

     }]}>Due on Receipt</Text>
  </View>

  {/* Row 3 */}
  <View style={styles.row}>
    <Text style={[styles.cell, {
      //  width: 79,
      width: wp('20%'), }]}>Winter garden, FL 347875</Text>
    <Text style={[styles.cell, {
        // width: 95,
      width: wp('24%'),

     }]}>2214 West Rd</Text>
    <Text style={[styles.cell, { 
       // width: 85,
      width: wp('22%'),

     }]}>DUE DATE:</Text>
    <Text style={[styles.cell, { 
    // width: 80,
      width: wp('20%'),
      }]}>05/02/2025</Text>
  </View>

  {/* Row 4 */}
  <View style={styles.row}>
    <Text style={[styles.cell, { 
      // width: 80,
      width: wp('20%'),
       }]}>Phone: 407-347-9537</Text>
    <Text style={[styles.cell, { 
       // width: 95,
      width: wp('24%'),

     }]}>Ozone, FL 32703</Text>
    <Text style={[styles.cell, { 
       // width: 85,
      width: wp('22%'),
      }]}></Text>
    <Text style={[styles.cell, { 
      // width: 80,
      width: wp('20%'),
       }]}></Text>
  </View>

  {/* Row 5 (optional for invoice email) */}
  <View style={styles.row}>
    <Text style={[styles.cell, {
        // width: 85,
      width: wp('22%'),
        }]}>Invoice: ap@prestigranding.com</Text>
    <Text style={[styles.cell, {
      //  width: 100,
       width: wp('28%'),
        }]}></Text>
    <Text style={[styles.cell, { 
    // width: 80,
      width: wp('20%'),
       }]}></Text>
    <Text style={[styles.cell, { 
    // width: 80,
      width: wp('20%'),
       }]}></Text>
  </View>
</View>

      {/* Services Table */}
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.th}>Date of Service</Text>
          <Text style={styles.th}>Description</Text>
          <Text style={styles.th}>Staff</Text>
          <Text style={styles.th}>Qty</Text>
          <Text style={styles.th}>Rate</Text>
          <Text style={styles.th}>Account</Text>
        </View>
        <FlatList
  data={tableData}
  keyExtractor={(_, index) => index.toString()}
  renderItem={({ item }) => {
    if (item[0] === 'section') {
      return (
        <View style={[styles.tableRow, { justifyContent: 'flex-start' }]}>
          <Text style={styles.sectionText}>{item[1]}</Text>
        </View>
      );
    }

    return (
      <View style={styles.tableRow}>
        {item.map((col, i) => (
          <Text key={i} style={[styles.td, { width: columnWidths[i],  }]}>
            {col}
          </Text>
        ))}
      </View>
    );
  }}
/>

      </View>
<View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 4, width: '100%',  }}>
    <View style={{ }}>
          <Text style={styles.payment}>We accept credit, ACH, wires & checks</Text>
          <Text style={styles.payment}>ACH Routing number: 063107513</Text>
          <Text style={styles.payment}>ACH Accounting number: 20200000048598</Text>
          <Text style={styles.payment}>Zelle: greadin@idea.com</Text>
        </View>

        <View style={{ 
          // width:130,
          width: wp('30%'),
           marginTop:10}}>  
          <View style={styles.totalRow}>
            <Text style={styles.payment}>Subtotal</Text>
            <Text style={styles.payment}>$1,525.00</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={[styles.payment1,{marginTop: 7}]}>Sales Tax</Text>
            <Text style={[styles.payment1,{marginTop: 7}]} >$0.00</Text>
          </View>
          <View style={styles.total1Row}>
            <Text style={styles.payment}>Total</Text>
            <Text style={styles.payment}>$1,525.00</Text>
          </View>
        </View>
        </View>
      
      </View>
    
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
   flex: 1,
    paddingHorizontal: 20,
     alignItems: 'center'
  },
  subcontainer: {
        // width: '100%',
        width: wp('90%'),
        // height:457,
        height: hp('57.5%'),
        backgroundColor: 'white',
        borderRadius: 11.48,
        marginTop: 20,
        marginBottom: 15,
        padding: 20,
        elevation: 1,
      },
  InvoicesText:{
    // fontSize: 11,
    fontSize: hp('1.5%'),
     fontWeight: '700',
       color: 'black', 
       fontFamily: 'Manrope' ,
        alignSelf: 'flex-start',
        marginBottom: 5
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    // alignItems: 'flex-start'
  },
  companyInfo: {
    flex: 1
  },
    row1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5
},
  label: {
    // fontSize: 8,
    fontSize: hp('1%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
    color: 'black',
  },
  value: {
      // fontSize: 8,
      fontSize: hp('1%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: '#00000080',

  },
  logo: {
    // width: 66,
    width: wp('17%'),
    // height: 55,
    height: hp('6.8%'),
    resizeMode: 'contain',
      marginTop: -22, 

    
  },
  billSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#000000',
    // height: 18.37,
    height: hp('2.5%'),
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius:7


  },
  billText: {
    // fontSize: 9,
    fontSize: hp('1.12%'),
    fontWeight: '500',
    fontFamily: 'Manrope',
    color: 'black',
  },
  
  
  table: {
    borderWidth: 1,
    borderColor: 'black',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#eee',
    borderColor: 'black',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderBottomWidth: 1,
    borderBottomColor: 'black',
    padding: 6,
    marginBottom: 5 ,
  
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 3,

    // borderTopWidth: 1,
    // borderColor: '#ccc'
  },
  th: {
    color: 'black',
    fontWeight: '500',
    // fontSize: 8,
    fontSize: hp('1.1%'),
    fontFamily: 'Manrope',
  },
  td: {
    fontFamily: 'Manrope',
    fontWeight: '400',
    // fontSize: 7,
    fontSize: hp('0.9%'),
    color: '#00000080',
  },
  sectionText: {
  fontWeight: '500',
  // fontSize: 8,
  fontSize: hp('1%'),
  fontFamily: 'Manrope',
 textAlign:'center',
  width: '100%',
},

  footerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginRight: 10,
  // width: '100%',
  // width: wp('80%'),
  paddingTop: 8,
  paddingBottom:4,
  // borderTopWidth: 1,
  // // borderColor: 'black',
  // marginTop: 16,
},
footer1Row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
paddingBottom:4,
  // width: '100%',
  // width: wp('80%'),
  // paddingTop: 8,
},

  footer: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 8,
    // width: '100%',
    paddingHorizontal: 10,
    borderTopWidth: 1
  },
  
  totalRow: {
    // paddingLeft: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // width: '100%',
paddingBottom:2
  },
   total1Row: {
    borderTopWidth:1,
    borderColor: 'black',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // width: '100%',
paddingVertical:5,

  },
rowContainer: {
  marginVertical: 8,
 

},

row: {
  flexDirection: 'row',
  marginBottom: 4,
},

cell: {
  // fontSize: 7,
  fontSize: hp('0.9%'),
  fontFamily: 'Manrope',
  fontWeight: '400',
  color: '#00000080',
  
},
payment:{
  // fontSize: 8,
  fontSize: hp('1%'),
  fontFamily: 'Manrope',
  fontWeight: '500',
  color: 'black',
  marginBottom: 4,
},
payment1:{
  // fontSize: 8,
  fontSize: hp('1%'),
  fontFamily: 'Manrope',
  fontWeight: '500',
  color: 'black',
  marginBottom: 4,
},
button:{
  backgroundColor:'#32546E',
  paddingVertical: 7,
  paddingHorizontal: 16,
  borderRadius: 12,
  elevation: 2,
  flexDirection:'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  
},
buttonText: {
  color: 'white',
  // fontSize: 16,
  fontSize: hp('1.98%'),
  fontWeight: '500',
  fontFamily: 'Manrope',
  marginLeft: 10
}

});

export default InvoicePreview;