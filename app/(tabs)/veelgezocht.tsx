import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

const ITEMS = [
  {
    icon: 'how-to-vote',
    titel: 'Verkiezingen',
    subtitel: 'Blijf op de hoogte van de verkiezingsuitslagen.',
    link: 'https://www.amsterdam.nl/verkiezingen/',
    extern: true,
  },
  {
    icon: 'directions-car',
    titel: 'Parkeren',
    subtitel: 'Alles over parkeren en verkeer in de stad.',
    link: 'https://www.amsterdam.nl/parkeren/',
    extern: true,
  },
  {
    icon: 'description',
    titel: 'Akten, uittreksels en verklaringen',
    subtitel: 'Geboorte-, huwelijks- en andere akten, uittreksel, VOG.',
    link: 'https://www.amsterdam.nl/burgerzaken/',
    extern: true,
  },
  {
    icon: 'home',
    titel: 'Verhuizing doorgeven',
    subtitel: 'Naar en binnen Amsterdam.',
    link: 'https://www.amsterdam.nl/burgerzaken/verhuizen-inschrijving-briefadres/verhuizing-binnen-amsterdam-doorgeven/',
    extern: true,
  },
  {
    icon: 'account-balance',
    titel: 'Afspraak maken op Stadsloket',
    subtitel: 'Bekijk voor welke onderwerpen u een afspraak kunt maken.',
    link: 'https://www.amsterdam.nl/contact/stadsloket/',
    extern: false,
  },
  {
    icon: 'euro',
    titel: 'Hulp bij een laag inkomen',
    subtitel: 'Regelingen bij laag inkomen / Pak je kans.',
    link: 'https://www.amsterdam.nl/werk-inkomen/hulp-bij-laag-inkomen/',
    extern: true,
  },
  {
    icon: 'directions-boat',
    titel: 'Vignet voor varen en afmeren',
    subtitel: 'Koop een vaarvignet als u met uw boot in Amsterdam en Weesp wilt varen of afmeren.',
    link: 'https://www.amsterdam.nl/verkeer-vervoer/varen/vaarvignet-aanvragen/',
    extern: true,
  },
];

export default function VeelGezochtScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Veel gezocht</Text>
          <TouchableOpacity onPress={() => router.push('/chat')} style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          <Text style={styles.introTekst}>
            Voor deze onderwerpen kunt u terecht op onze website.
          </Text>

          {/* LIJST */}
          {ITEMS.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.item}
              onPress={() => Linking.openURL(item.link)}
              activeOpacity={0.7}
            >
              <MaterialIcons
                name={item.icon as any}
                size={28}
                color={ADAM_BLUE}
                style={styles.itemIcon}
              />
              <View style={styles.itemTekstContainer}>
                <Text style={styles.itemTitel}>{item.titel}</Text>
                <Text style={styles.itemSubtitel}>{item.subtitel}</Text>
              </View>
              {item.extern ? (
                <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
              ) : (
                <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
              )}
            </TouchableOpacity>
          ))}

          {/* NIET GEVONDEN */}
          <View style={styles.nietGevondenContainer}>
            <Text style={styles.nietGevondenTitel}>Niet gevonden wat u zocht?</Text>
            <Text style={styles.nietGevondenTekst}>
              Kijk dan op onze website waar al onze informatie staat.
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => Linking.openURL('https://www.amsterdam.nl')}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryBtnTekst}>Naar amsterdam.nl</Text>
              <MaterialIcons name="open-in-new" size={18} color="white" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>

          {/* AI ASSISTENT */}
          <View style={styles.assistentContainer}>
            <Text style={styles.assistentTitel}>Vragen? Stel ze aan onze assistent!</Text>
            <Text style={styles.assistentTekst}>
              Onze digitale assistent helpt u direct met al uw vragen over de gemeente Amsterdam.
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

  // Intro
  introTekst: {
    fontSize: 18,
    color: ADAM_BLACK,
    lineHeight: 28,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // Items
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  itemIcon: { marginRight: 16, flexShrink: 0 },
  itemTekstContainer: { flex: 1, marginRight: 8 },
  itemTitel: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE, marginBottom: 4 },
  itemSubtitel: { fontSize: 14, color: ADAM_BLACK, lineHeight: 20 },

  // Niet gevonden
  nietGevondenContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
  },
  nietGevondenTitel: { fontSize: 22, fontWeight: '900', color: ADAM_BLACK, marginBottom: 8 },
  nietGevondenTekst: { fontSize: 16, color: ADAM_BLACK, lineHeight: 24, marginBottom: 20 },
  primaryBtn: {
    backgroundColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryBtnTekst: { color: 'white', fontSize: 16, fontWeight: '600' },

  // Assistent
  assistentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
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