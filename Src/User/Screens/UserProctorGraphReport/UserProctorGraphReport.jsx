import { ScrollView, StyleSheet, Text, View, Modal, FlatList, TouchableOpacity, Dimensions, Platform } from 'react-native'
import React, { useState } from 'react'
import HeaderwTitle from '../../../Components/HeaderwTitle'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Svg, { G, Rect, Line, Path, Circle, Text as SvgText } from 'react-native-svg';
import AddButton from '../../../Components/AddButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TestReport from '../../../Components/TestReport';
import InputbgWhite from '../../../Components/InputbgWhite'
import CustomButton from '../../../Components/CustomButton'
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';



const { width: screenW } = Dimensions.get("window");

// --- Graph sizing ---
const outerW = screenW * 0.95;
const outerH = outerW * 0.95;
const pad = { top: 20, right: 20, bottom: 50, left: 50 };

// scales
const plotW = outerW - pad.left - pad.right;
const plotH = outerH - pad.top - pad.bottom;

// dynamic font size
const graphFont = Math.round(screenW * 0.0215);

// --- Axes ranges ---
const xMin = 6.0;
const xMax = 18.0;
const yMin = 109.0;
const yMax = 114.0;

// mapping functions
const xScale = (x) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
const yScale = (y) => pad.top + (1 - (y - yMin) / (yMax - yMin)) * plotH;

// grid steps (5×5 minor per major)
const majorX = 2.0;
const majorY = 0.5;
const minorX = majorX / 5; // 0.4
const minorY = majorY / 5; // 0.1

// ---- Curve points ----
const points = [
  { x: 8.2, y: 110.8 },
  { x: 9.5, y: 110.72 },
  { x: 11.0, y: 111.7 },
  { x: 12.2, y: 112.6 },
  { x: 13.4, y: 112.48 },
  { x: 15.1, y: 111.25 },
  { x: 16.6, y: 110.0 },
];

// --- Catmull–Rom to Bezier path ---
const catmullRom2bezier = (pts) => {
  if (pts.length < 2) return "";
  const p = pts;
  const path = [`M ${xScale(p[0].x)} ${yScale(p[0].y)}`];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = i === 0 ? p[0] : p[i - 1];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = i + 2 < p.length ? p[i + 2] : p[p.length - 1];

    const x1 = xScale(p1.x);
    const y1 = yScale(p1.y);
    const x2 = xScale(p2.x);
    const y2 = yScale(p2.y);

    const t = 1.0;
    const cp1x = x1 + ((xScale(p2.x) - xScale(p0.x)) / 6) * t;
    const cp1y = y1 + ((yScale(p2.y) - yScale(p0.y)) / 6) * t;
    const cp2x = x2 - ((xScale(p3.x) - xScale(p1.x)) / 6) * t;
    const cp2y = y2 - ((yScale(p3.y) - yScale(p1.y)) / 6) * t;

    path.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`);
  }
  return path.join(" ");
};

const curvePath = catmullRom2bezier(points);

// dashed crosshair at apex
const apex = { x: 12.7, y: 112.68 };

// label helpers
const fmt = (n, d = 1) => n.toFixed(d);

// generate grid lines
const vLines = [];
for (let x = xMin; x <= xMax + 1e-6; x += minorX) vLines.push(+x.toFixed(2));

const hLines = [];
for (let y = yMin; y <= yMax + 1e-6; y += minorY) hLines.push(+y.toFixed(2));

const xTicks = [];
for (let x = xMin; x <= xMax + 1e-6; x += majorX) xTicks.push(+x.toFixed(1));

const yTicks = [];
for (let y = yMin; y <= yMax + 1e-6; y += majorY) yTicks.push(+y.toFixed(1));

const UserProctorGraphReport = () => {
    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, padding: 20 }} nestedScrollEnabled={true} contentContainerStyle={{ flexGrow: 1}}>
                <HeaderwTitle title="View Report" />
                <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 20, color: 'black', alignSelf: 'center', fontFamily: 'Manrope' }}>
                    Proctor Graph and Data Sheet
                </Text>
                <View style={{ marginTop: 15, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
                    <View style={{ backgroundColor: '#F2F2F2', borderRadius: 20, padding: 20 }}>
                        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                            <View style={{ width: wp('25%') }}>
                                <Text style={styles.heading}>Project:</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>1012 and 1014 Hazzard Avenue, {'\n'}
                                    Eustis FL</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                            <View style={{ width: wp('25%') }}>
                                <Text style={styles.heading}>Contractor:</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>Innovative Investment Group of {'\n'}Central FL</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                            <View style={{ width: wp('25%') }}>
                                <Text style={styles.heading}>Superintendent:</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>Andrew Kager</Text>
                            </View>
                        </View>
                        <View style={{flexDirection:'row', marginBottom:10}}>
                        <View style={{width: wp('25%')}}>
                        <Text style={styles.heading}>Sample Location:</Text>
                        </View>
                        <View>
                        <Text style={styles.text}>Driveway</Text>
                        </View>
                    </View>
                        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                            <View style={{ width: wp('25%') }}>
                                <Text style={styles.heading}>Project#:</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>RES25-123{'\n'}RES25-124</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                            <View style={{ width: wp('25%') }}>
                                <Text style={styles.heading}>Sampled:</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>12/05/2025</Text>
                            </View>
                        </View>
                        <View style={{flexDirection:'row', marginBottom:10}}>
                        <View style={{width: wp('25%')}}>
                        <Text style={styles.heading}>Tested:</Text>
                        </View>
                        <View>
                        <Text style={styles.text}>12/05/2025</Text>
                        </View>
                    </View>
                        <View style={{flexDirection:'row', marginBottom:10}}>
                        <View style={{width: wp('25%')}}>
                        <Text style={styles.heading}>Field tech:</Text>
                        </View>
                        <View>
                        <Text style={styles.text}>J. Orsini</Text>
                        </View>
                    </View>
                        <View style={{flexDirection:'row', marginBottom:10}}>
                        <View style={{width: wp('25%')}}>
                        <Text style={styles.heading}>Lab tech:</Text>
                        </View>
                        <View>
                        <Text style={styles.text}>J. Ayala</Text>
                        </View>
                    </View>
                    </View>
                </View>

 <View style={{marginTop:20, backgroundColor:'white', borderRadius:20, padding:20}}>
            <View style={styles.field}>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
                <Text style={styles.heading}>Field material appearance:</Text>
                <Text style={styles.heading1}>Dark gray / brown silty{'\n'}sand with roots</Text>
                </View>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:10}}>
                <Text style={styles.heading}>Tasted material description:</Text>
                <Text style={styles.heading1}>Dark gray / brown silty{'\n'}sand with roots</Text>
                </View>
            </View>
            
        </View>

                
<View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 20 }}>
  <View style={{ flexDirection: 'row' , backgroundColor:'#F2F2F2' }}>
    <View style={[styles.tableCellBox]}>
      <Text style={styles.tableHeader}>Point no.</Text>
    </View>
    <View style={[styles.tableCellBox, ]}>
      <Text style={styles.tableHeader}>Moisture %</Text>
    </View>
    <View style={[styles.tableCellBox]}>
      <Text style={styles.tableHeader}>Dry Density{'\n'}(PCF)</Text>
    </View>
    <View style={[styles.tableCellBox]}>
      <Text style={styles.tableHeader}>Wet Density{'\n'}(PCF)</Text>
    </View>
  </View>

 
  {[
    { point: 1, moisture: '7.9', dry: '111.4', wet: '120.2' },
    { point: 2, moisture: '10.1', dry: '112.5', wet: '126.2' },
    { point: 3, moisture: '11.6', dry: '113.2', wet: '112.3' },
    { point: 4, moisture: '13.9', dry: '109.6', wet: '122.9' },
  ].map((item, index) => (
    <View key={index} style={{ flexDirection: 'row', backgroundColor:'#F2F2F2' }}>
      <View style={styles.tableCellBox}><Text style={styles.tableCell}>{item.point}</Text></View>
      <View style={styles.tableCellBox}><Text style={styles.tableCell}>{item.moisture}</Text></View>
      <View style={styles.tableCellBox}><Text style={styles.tableCell}>{item.dry}</Text></View>
      <View style={styles.tableCellBox}><Text style={styles.tableCell}>{item.wet}</Text></View>
    </View>
  ))}



       
        <View style={{ marginTop: 15, backgroundColor: 'white', borderRadius: 20, }}>
          <Text style={[styles.text, { textAlign: 'justify' }]}>
            This proctor compaction test was performed in accordance with ASM or A.A.S.H.T.O. Standard practice for the 
            moisture density relationship of soil & the standard method test for laboratory determination of moisture 
            content of soils (AASHTO T - 265)
          </Text>
        </View>

      
        <View style={{  backgroundColor:'#F2F2F2',  marginTop: 15 }}>
          <View style={{ flexDirection: 'row' }}>
            <View style={styles.methodBox}><Text style={styles.methodText}>ASTM D - 1557</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>X</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>ASTM D - 698</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>AASHTO-T - 180</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>AASHTO-T - 99</Text></View>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <View style={styles.methodBox}><Text style={styles.methodText}>Method A</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>X</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>Method B</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>Method C</Text></View>
            <View style={styles.methodBox}><Text style={styles.methodText}>Method D</Text></View>
          </View>
        </View>

</View>


<View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 15 }}>
  {/* Header Row */}
  <View style={{ flexDirection: 'row', backgroundColor:'white'}}>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableHeader}>Proctor Curve Values</Text>
    </View>
  </View>

  
  <View style={{ flexDirection: 'row',backgroundColor:'#F2F2F2'  }}>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>Dry Density(pcf)</Text>
    </View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>111.4</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>112.4</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>113.2</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>109.3</Text></View>
  </View>

  
  <View style={{ flexDirection: 'row',backgroundColor:'#F2F2F2'   }}>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>Moisture Content (%)</Text>
    </View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>7.9</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>10.1</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>11.6</Text></View>
    <View style={styles.tableCellBox}><Text style={styles.tableCell}>13.9</Text></View>
  </View>
</View>


<View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 15 }}>
  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2'}}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>Optimum Moisture %</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>11.6</Text>
    </View>
  </View>
  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2' }}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>Maximum Dry Density (PCF)</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>113.2</Text>
    </View>
  </View>
</View>



<View style={{ marginTop: 20, backgroundColor: 'white', borderRadius: 20, padding: 15 }}>
      <View style={{ flexDirection: 'row', backgroundColor:'white'}}>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableHeader}>Wash 200 ASTM D1140/ AASHTO T -11</Text>
    </View>
  </View>
  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2' }}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>WASH #</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>9662-144</Text>
    </View>
  </View>

  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2'}}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>Initial Dry Mass (g):</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>163.8</Text>
    </View>
  </View>

  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2'}}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>Final Dry Mass (g):</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>157.3</Text>
    </View>
  </View>

  <View style={{ flexDirection: 'row', backgroundColor:'#F2F2F2' }}>
    <View style={[styles.tableCellBox, { flex: 1.5 }]}>
      <Text style={styles.tableCell}>% Passing 200 Sieve:</Text>
    </View>
    <View style={[styles.tableCellBox, { flex: 1 }]}>
      <Text style={styles.tableCell}>4.0</Text>
    </View>
  </View>
</View>

 <View style={styles.wrapper}>
      <Text style={styles.title}>Moisture Content Vs. Dry Density Curve</Text>

      <Svg width={outerW} height={outerH}>
        {/* background card */}
        <G>
          <Rect
            x={2}
            y={2}
            width={outerW - 4}
            height={outerH - 4}
            rx={22}
            ry={22}
            fill="#ffffff"
          />
        </G>

        {/* plot area border */}
        <G>
          <Rect
            x={pad.left}
            y={pad.top}
            width={plotW}
            height={plotH}
            fill="#ffffff"
            stroke="#9e9e9e"
            strokeWidth={2}
          />
        </G>

        {/* grid lines */}
        <G opacity={0.6}>
          {vLines.map((x, i) => (
            <Line
              key={`vx-${i}`}
              x1={xScale(x)}
              y1={pad.top}
              x2={xScale(x)}
              y2={pad.top + plotH}
              stroke="#00000099"
              strokeWidth={i % Math.round(majorX / minorX) === 0 ? 1.1 : 0.45}
            />
          ))}
          {hLines.map((y, i) => (
            <Line
              key={`hy-${i}`}
              x1={pad.left}
              y1={yScale(y)}
              x2={pad.left + plotW}
              y2={yScale(y)}
              stroke="#00000099"
              strokeWidth={i % Math.round(majorY / minorY) === 0 ? 1.1 : 0.45}
            />
          ))}
        </G>

        {/* ticks + labels */}
        <G>
          {xTicks.map((x, i) => (
            <G key={`xt-${i}`}>
              <Line
                x1={xScale(x)}
                y1={pad.top + plotH}
                x2={xScale(x)}
                y2={pad.top + plotH + 6}
                stroke="#00000099"
                strokeWidth={1.2}
              />
              <SvgText
                x={xScale(x)}
                y={pad.top + plotH + 17}
                fontSize={graphFont}
                fill="black"
                textAnchor="middle"
              >
                {fmt(x, 1)}
              </SvgText>
            </G>
          ))}
          {yTicks.map((y, i) => (
            <G key={`yt-${i}`}>
              <Line
                x1={pad.left - 6}
                y1={yScale(y)}
                x2={pad.left}
                y2={yScale(y)}
                stroke="#00000099"
                strokeWidth={1.2}
              />
              <SvgText
                x={pad.left - 9}
                y={yScale(y) + 5}
                fontSize={graphFont}
                fill="#333"
                textAnchor="end"
              >
                {fmt(y, 1)}
              </SvgText>
            </G>
          ))}
        </G>

        {/* axis titles */}
        <G>
          <SvgText
            x={pad.left + plotW / 2}
            y={outerH - 15}
            fontSize={graphFont + 2}
             fontWeight="700"
             marginBottom={10}
            fill="black"
            textAnchor="middle"
          >
            % Moisture
          </SvgText>
          <SvgText
            x={pad.left - 50}
            y={pad.top + plotH / 1.85}
            fontSize={graphFont + 2}
            fontWeight="700"
            fill="black"
            textAnchor="middle"
            transform={`rotate(-90, ${pad.left - 48}, ${pad.top + plotH / 2})`}
          >
            Dry Density
          </SvgText>
        </G>

        {/* dashed crosshair */}
        <G>
          <Line
            x1={pad.left}
            y1={yScale(apex.y)}
            x2={xScale(apex.x)}
            y2={yScale(apex.y)}
            stroke="#000"
            strokeWidth={2.3}   // thinner
            strokeDasharray="8,8"
            opacity={0.8}
          />
          <Line
            x1={xScale(apex.x)}
            y1={yScale(yMin)}
            x2={xScale(apex.x)}
            y2={yScale(apex.y)}
            stroke="#000"
            strokeWidth={2.3}   // thinner
            strokeDasharray="8,8"
            opacity={0.8}
          />
        </G>

        {/* red curve */}
        <Path
          d={curvePath}
          fill="none"
          stroke="#e02020"
          strokeWidth={2.05}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* black markers */}
        <G>
          {[0, 2, 6].map((idx) => (
            <Circle
              key={`dot-${idx}`}
              cx={xScale(points[idx].x)}
              cy={yScale(points[idx].y)}
              r={2.3}
              fill="#000"
            />
          ))}
        </G>
      </Svg>

      <Text style={styles.footer}>Respectfully Submitted</Text>
    </View>

            </ScrollView>
        </View>
    )
}

export default UserProctorGraphReport

const styles = StyleSheet.create({
    heading: {
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
     heading1: {
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '400',
        color: 'black',
        fontFamily: 'Manrope',
    },
    text: {
        fontSize: hp('1.5%'),
        // fontSize:12,
        fontWeight: '400',
        color: 'black',
        fontFamily: 'Manrope',
    },
     field:{
        backgroundColor:'#F2F2F2',
        borderRadius:20,
        paddingHorizontal:15,
        paddingVertical:15,
        marginTop:10,
        marginBottom:10,
       
    },
     Topic:{
        fontSize: hp('2%'),
        // fontSize:12,
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
    },
        tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#ddd',
        paddingVertical: 8,
    },
    tableHeader: {
        fontSize: hp('1.5%'),
        fontWeight: '600',
        color: 'black',
        textAlign: 'center',
        fontFamily: 'Manrope',
    },
    tableCell: {
        fontSize: hp('1.5%'),
        fontWeight: '400',
        color: 'black',
        textAlign: 'center',
        fontFamily: 'Manrope',
    },
    methodBox: {
        flex: 1,
        borderWidth: 0.5,
        borderColor: 'black',
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    methodText: {
        fontSize: hp('1.5%'),
        fontWeight: '500',
        color: 'black',
        textAlign: 'center',
        fontFamily: 'Manrope',
    },
    tableCellBox: {
        flex: 1,
        borderWidth: 0.5,
        borderColor: 'black',
        paddingVertical: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
 title: {
    fontSize: hp("1.5%"),
    fontWeight: '500',
    marginBottom: hp("2%"),
  },
  wrapper: {
    // backgroundColor: '#f2f2f2',
    // borderRadius: 22,
    paddingTop: 10,
    paddingBottom: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    
  },
  footer: {
    marginTop: 8,
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
})