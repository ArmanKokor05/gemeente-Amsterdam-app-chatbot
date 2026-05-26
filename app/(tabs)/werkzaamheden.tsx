import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

export default function WerkzaamhedenScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Werkzaamheden</Text>
          <TouchableOpacity onPress={() => router.push('/chat')} style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          {/* HERO ICOON */}
          <View style={styles.heroContainer}>
            <MaterialCommunityIcons name="road-variant" size={80} color={ADAM_BLUE} />
          </View>

          {/* SECTIE 1 */}
          <View style={styles.section}>
            <Text style={styles.paginaTitel}>Werkzaamheden in Amsterdam</Text>
            <Text style={styles.bodyTekst}>
              Bekijk alle actuele werkzaamheden in Amsterdam. U vindt informatie over wegwerkzaamheden, bouwprojecten en andere projecten in uw buurt.
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => Linking.openURL('https://www.amsterdam.nl/projecten/')}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryBtnTekst}>Bekijk alle werkzaamheden</Text>
              <MaterialIcons name="open-in-new" size={18} color="white" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>

          {/* SECTIE 2 - Info items */}
          <TouchableOpacity
            style={styles.navigatieItem}
            onPress={() => Linking.openURL('https://www.amsterdam.nl/projecten/')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="map-marker-radius" size={28} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Werkzaamheden in mijn buurt</Text>
              <Text style={styles.navSubtitel}>Zoek op adres of postcode.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navigatieItem}
            onPress={() => Linking.openURL('https://www.amsterdam.nl/verkeer-vervoer/werkzaamheden/')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="traffic" size={28} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Verkeershinder</Text>
              <Text style={styles.navSubtitel}>Bekijk welke wegen zijn afgesloten of omgeleid.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navigatieItem}
            onPress={() => Linking.openURL('https://www.amsterdam.nl/projecten/')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="notifications-active" size={28} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Blijf op de hoogte</Text>
              <Text style={styles.navSubtitel}>Volg een project en ontvang updates.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          {/* AI ASSISTENT */}
          <View style={styles.assistentContainer}>
            <Text style={styles.assistentTitel}>Vragen over werkzaamheden?</Text>
            <Text style={styles.assistentTekst}>
              Onze digitale assistent helpt u snel met al uw vragen over werkzaamheden in Amsterdam.
            </Text>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={() => router.push('/chat')}
              activeOpacity={0.8}
            >
              <Text style={styles.outlineBtnTekst}>Stel een vraag aan onze assistent</Text>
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

  // Hero
  heroContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#F8F8F8',
  },

  // Sectie
  section: { paddingHorizontal: 20, paddingVertical: 24 },
  paginaTitel: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  bodyTekst: { fontSize: 17, color: ADAM_BLACK, lineHeight: 26, marginBottom: 24 },

  // Knoppen
  primaryBtn: {
    backgroundColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryBtnTekst: { color: 'white', fontSize: 16, fontWeight: '600' },

  // Navigatie items
  navigatieItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  navIcon: { marginRight: 16, flexShrink: 0 },
  navTekstContainer: { flex: 1, marginRight: 8 },
  navTitel: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE, marginBottom: 4 },
  navSubtitel: { fontSize: 14, color: ADAM_BLACK, lineHeight: 20 },

  // Assistent
  assistentContainer: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20 },
  assistentTitel: { fontSize: 22, fontWeight: '900', color: ADAM_BLACK, marginBottom: 8 },
  assistentTekst: { fontSize: 16, color: ADAM_BLACK, lineHeight: 24, marginBottom: 20 },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  outlineBtnTekst: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
});