import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

export default function StadspasScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stadspas</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          {/* HERO AFBEELDING */}
          <Image
            source={require('@/assets/images/stadspas-kaart.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />

          {/* SECTIE 1 - DigiD inloggen */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Zet uw Stadspas in de app</Text>
            <Text style={styles.sectionText}>
              Log eenmalig in met DigiD en zet uw Stadspas in de app. Daarna kunt u de Stadspas offline gebruiken en laten scannen.
            </Text>

            <TouchableOpacity
              style={styles.digidBtn}
              activeOpacity={0.8}
              onPress={() => Linking.openURL('https://digid.nl/inloggen')}
            >
              <Image
                source={require('@/assets/images/digid-logo.png')}
                style={styles.digidLogoImage}
                resizeMode="cover"
              />
              <View style={styles.digidDivider} />
              <Text style={styles.digidBtnText}>Inloggen met DigiD</Text>
            </TouchableOpacity>
          </View>

          {/* SECTIE 2 - Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Stadspas</Text>
            <Text style={styles.sectionText}>
              De Stadspas is voor Amsterdammers met een laag inkomen en weinig vermogen. Met de Stadspas kunt u gratis of met korting leuke activiteiten doen.
            </Text>
            <TouchableOpacity
              style={styles.outlineBtn}
              activeOpacity={0.8}
              onPress={() => Linking.openURL('https://formulieren.amsterdam.nl/TriplEforms/DirectRegelen/formulier/nl-NL/evAmsterdam/HulpBijLaagInkomen.aspx/Inleiding')}
            >
              <Text style={styles.outlineBtnText}>Stadspas aanvragen</Text>
              <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>

          {/* SECTIE 3 - AI Assistent */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vragen over de Stadspas?</Text>
            <Text style={styles.sectionText}>
              Onze digitale assistent helpt u snel met al uw vragen over de Stadspas in Amsterdam.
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
  headerTitle: { fontSize: 17, fontWeight: '700', color: ADAM_BLACK, textAlign: 'center' },
  content: { flex: 1 },
  contentContainer: { paddingBottom: 40 },

  // Hero
  heroImage: {
    width: '100%',
    height: 260,
  },

  // Secties
  section: { paddingHorizontal: 20, paddingVertical: 20 },
  sectionTitle: { fontSize: 26, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  sectionText: { fontSize: 17, color: '#333333', lineHeight: 26, marginBottom: 24 },

  // DigiD knop
  digidBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    overflow: 'hidden',
    height: 54,
  },
  digidLogoImage: {
    width: 54,
    height: 54,
  },
  digidDivider: {
    width: 8,
    height: 54,
    backgroundColor: 'white',
  },
  digidBtnText: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: ADAM_BLUE,
    height: 54,
    textAlignVertical: 'center',
    paddingTop: 17, // ← dit toevoegen
  },

  // Outline knop
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  outlineBtnText: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
});