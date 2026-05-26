import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

export default function HandigScreen() {
  const router = useRouter();
  const [gevonden, setGevonden] = useState<'ja' | 'nee' | null>(null);
  const [tekst, setTekst] = useState('');
  const [verstuurd, setVerstuurd] = useState(false);

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Handig in de stad</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          <Text style={styles.introTekst}>Kies een onderwerp en u vindt alle plekken op de kaart.</Text>

          {/* TEGELS */}
          <View style={styles.tegelRij}>
            <TouchableOpacity
              style={styles.tegel}
              onPress={() => Linking.openURL('https://maps.amsterdam.nl/openbare_toiletten/')}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="toilet" size={40} color="white" />
              <Text style={styles.tegelTekst}>Openbare toil...</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tegel}
              onPress={() => Linking.openURL('https://www.waternet.nl/service-en-contact/drinkwater/drinkwater-in-de-stad/gratis-openbaar-drinkwater/')}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="water-pump" size={40} color="white" />
              <Text style={styles.tegelTekst}>Drinkwater</Text>
            </TouchableOpacity>
          </View>

          {/* FEEDBACK */}
          <View style={styles.feedbackContainer}>
            <Text style={styles.feedbackVraag}>Heeft u gevonden wat u zocht?</Text>
            <View style={styles.jaNeeRij}>
              <TouchableOpacity
                style={[styles.jaNeeBtn, gevonden === 'ja' && styles.jaNeeBtnActief]}
                onPress={() => { setGevonden('ja'); setTekst(''); setVerstuurd(false); }}
              >
                <Text style={[styles.jaNeeTekst, gevonden === 'ja' && styles.jaNeeTekstActief]}>Ja</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.jaNeeBtn, gevonden === 'nee' && styles.jaNeeBtnActief]}
                onPress={() => { setGevonden('nee'); setVerstuurd(false); }}
              >
                <Text style={[styles.jaNeeTekst, gevonden === 'nee' && styles.jaNeeTekstActief]}>Nee</Text>
              </TouchableOpacity>
            </View>

            {/* Als Ja */}
            {gevonden === 'ja' && !verstuurd && (
              <View>
                <Text style={styles.feedbackSubVraag}>
                  Heeft u een tip om de app beter te maken? <Text style={styles.optioneel}>(Niet verplicht)</Text>
                </Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={5}
                  value={tekst}
                  onChangeText={setTekst}
                  textAlignVertical="top"
                />
                <TouchableOpacity style={styles.verstuurBtn} onPress={() => setVerstuurd(true)}>
                  <Text style={styles.verstuurTekst}>Verstuur</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Als Nee */}
            {gevonden === 'nee' && !verstuurd && (
              <View>
                <Text style={styles.feedbackSubVraag}>Wat zocht u?</Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={5}
                  value={tekst}
                  onChangeText={setTekst}
                  textAlignVertical="top"
                />
                <TouchableOpacity style={styles.verstuurBtn} onPress={() => setVerstuurd(true)}>
                  <Text style={styles.verstuurTekst}>Verstuur</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Bevestiging */}
            {verstuurd && (
              <Text style={styles.bevestigingTekst}>Bedankt voor uw feedback!</Text>
            )}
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
  contentContainer: { padding: 20, paddingBottom: 40 },
  introTekst: { fontSize: 22, color: ADAM_BLACK, lineHeight: 32, marginBottom: 30 },

  // Tegels
  tegelRij: { flexDirection: 'row', gap: 12, marginBottom: 40 },
  tegel: {
    width: 145,
    height: 145,
    backgroundColor: ADAM_BLUE,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  tegelTekst: { color: 'white', fontSize: 15, fontWeight: '600', textAlign: 'center' },

  // Feedback
  feedbackContainer: { marginTop: 8 },
  feedbackVraag: { fontSize: 17, fontWeight: '800', color: ADAM_BLACK, marginBottom: 16 },
  jaNeeRij: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  jaNeeBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    borderRadius: 4,
    minWidth: 70,
    alignItems: 'center',
  },
  jaNeeBtnActief: { backgroundColor: ADAM_BLUE },
  jaNeeTekst: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
  jaNeeTekstActief: { color: 'white' },
  feedbackSubVraag: { fontSize: 16, fontWeight: '700', color: ADAM_BLACK, marginBottom: 10 },
  optioneel: { fontWeight: '400', color: '#666' },
  textArea: {
    borderWidth: 1,
    borderColor: ADAM_BLUE,
    padding: 12,
    fontSize: 16,
    height: 150,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  verstuurBtn: {
    backgroundColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  verstuurTekst: { color: 'white', fontSize: 16, fontWeight: '600' },
  bevestigingTekst: { fontSize: 16, color: ADAM_BLUE, fontWeight: '600', marginTop: 8 },
});