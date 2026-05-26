import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Rect, Circle, Path, Line, Polygon, Text as SvgText } from 'react-native-svg';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

function ParkerenIllustration() {
  return (
    <Svg width="100%" height="200" viewBox="0 0 375 200">
      {/* Gebouw links groot */}
      <Rect x="20" y="60" width="60" height="130" fill="#003D7C" />
      <Rect x="30" y="70" width="15" height="20" fill="white" opacity="0.4" />
      <Rect x="55" y="70" width="15" height="20" fill="white" opacity="0.4" />
      <Rect x="30" y="100" width="15" height="20" fill="white" opacity="0.4" />
      <Rect x="55" y="100" width="15" height="20" fill="white" opacity="0.4" />
      <Path d="M35 60 Q50 30 65 60" fill="#003D7C" />

      {/* Gebouw midden links */}
      <Rect x="90" y="90" width="40" height="100" fill="#003D7C" opacity="0.7" />
      <Rect x="98" y="100" width="10" height="12" fill="white" opacity="0.4" />
      <Rect x="114" y="100" width="10" height="12" fill="white" opacity="0.4" />

      {/* Gebouw rechts groot */}
      <Rect x="270" y="50" width="80" height="140" fill="#003D7C" />
      <Rect x="280" y="65" width="15" height="15" fill="white" opacity="0.4" />
      <Rect x="305" y="65" width="15" height="15" fill="white" opacity="0.4" />
      <Rect x="280" y="90" width="15" height="15" fill="white" opacity="0.4" />
      <Rect x="305" y="90" width="15" height="15" fill="white" opacity="0.4" />
      <Rect x="280" y="115" width="15" height="15" fill="white" opacity="0.4" />
      <Rect x="305" y="115" width="15" height="15" fill="white" opacity="0.4" />

      {/* Klein huisje */}
      <Rect x="200" y="120" width="55" height="70" fill="#003D7C" opacity="0.5" />
      <Polygon points="197,120 255,120 226,90" fill="#003D7C" opacity="0.6" />

      {/* Boom */}
      <Rect x="235" y="155" width="8" height="35" fill="#003D7C" opacity="0.4" />
      <Circle cx="239" cy="145" r="22" fill="#003D7C" opacity="0.35" />

      {/* Grond lijn */}
      <Line x1="0" y1="185" x2="375" y2="185" stroke="#003D7C" strokeWidth="2" />

      {/* Parkeer paal */}
      <Rect x="133" y="125" width="6" height="60" fill={ADAM_BLACK} />
      {/* Parkeer bord */}
      <Rect x="118" y="105" width="34" height="34" rx="4" fill={ADAM_BLACK} />
      <Rect x="122" y="109" width="26" height="26" rx="3" fill="white" />
      <SvgText x="135" y="128" fontSize="18" fontWeight="900" fill={ADAM_BLACK} textAnchor="middle">
        P
      </SvgText>

      {/* Auto */}
      <Rect x="155" y="155" width="125" height="30" rx="8" fill={ADAM_BLACK} />
      <Rect x="170" y="138" width="88" height="26" rx="6" fill={ADAM_BLACK} />
      <Rect x="175" y="141" width="32" height="18" rx="3" fill="#555" />
      <Rect x="215" y="141" width="32" height="18" rx="3" fill="#555" />
      <Circle cx="182" cy="187" r="14" fill="#222" />
      <Circle cx="182" cy="187" r="7" fill="#666" />
      <Circle cx="258" cy="187" r="14" fill="#222" />
      <Circle cx="258" cy="187" r="7" fill="#666" />
      <Rect x="277" y="162" width="8" height="6" rx="2" fill="#FFD700" />
    </Svg>
  );
}

export default function ParkerenScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Aanmelden parkeren</Text>
          <TouchableOpacity onPress={() => router.push('/chat')} style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          {/* ILLUSTRATIE */}
          <View style={styles.illustrationContainer}>
            <ParkerenIllustration />
          </View>

          {/* SECTIE 1 - Inloggen */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Start parkeersessie</Text>
            <Text style={styles.sectionText}>
              Log in als vergunninghouder of bezoeker om de parkeersessie te starten en te betalen.
            </Text>
            <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.8}>
              <Text style={styles.primaryBtnText}>Inloggen</Text>
            </TouchableOpacity>
          </View>


          {/* SECTIE 2 - Meer info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Alles over parkeren</Text>
            <Text style={styles.sectionText}>
              In de app regelt u parkeersessies. Op de website staat meer informatie, zoals over vergunningen, zones, boetes en tarieven.
            </Text>
            <TouchableOpacity
              style={styles.outlineBtn}
              activeOpacity={0.8}
              onPress={() => Linking.openURL('https://www.amsterdam.nl/parkeren/')}
            >
              <Text style={styles.outlineBtnText}>Lees meer over parkeren</Text>
              <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>


          {/* SECTIE 3 - AI Assistent */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vragen over parkeren?</Text>
            <Text style={styles.sectionText}>
              Onze digitale assistent helpt u snel met al uw vragen over parkeren in Amsterdam.
            </Text>
            <TouchableOpacity
              style={styles.outlineBtn}
              activeOpacity={0.8}
              onPress={() => router.push('/chat')}
            >
              <Text style={styles.outlineBtnText}>Stel een vraag aan onze assistent</Text>
              <MaterialIcons name="chat" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    marginTop: -60,
    zIndex: 10,
  },
  backButton: { width: 40, padding: 4 },
  helpButton: { width: 40, alignItems: 'flex-end' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: ADAM_BLACK, textAlign: 'center' },
  content: { flex: 1 },
  contentContainer: { paddingBottom: 40 },
  illustrationContainer: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  section: { paddingHorizontal: 20, paddingVertical: 24 },
  sectionTitle: { fontSize: 26, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  sectionText: { fontSize: 17, color: '#333333', lineHeight: 26, marginBottom: 24 },
  primaryBtn: {
    backgroundColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  primaryBtnText: { color: 'white', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#EEEEEE', marginHorizontal: 20 },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 6,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  outlineBtnText: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
});