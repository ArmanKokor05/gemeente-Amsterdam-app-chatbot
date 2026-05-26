import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';
const ADAM_GREEN = '#00A03C';

const STADSLOKETTEN = [
  { naam: 'Stadsloket Centrum', adres: 'Amstel 1', postcode: '1011 PN Amsterdam', maps: 'https://maps.google.com/?q=Amstel+1+Amsterdam' },
  { naam: 'Stadsloket Nieuw-West', adres: 'Osdorpplein 1000', postcode: '1068 TD Amsterdam', maps: 'https://maps.google.com/?q=Osdorpplein+1000+Amsterdam' },
  { naam: 'Stadsloket Noord', adres: 'Buikslotermeerplein 2000', postcode: '1025 ZG Amsterdam', maps: 'https://maps.google.com/?q=Buikslotermeerplein+2000+Amsterdam' },
  { naam: 'Stadsloket Oost', adres: 'Oranje-Vrijstaatkade 2', postcode: '1093 KS Amsterdam', maps: 'https://maps.google.com/?q=Oranje-Vrijstaatkade+2+Amsterdam' },
  { naam: 'Stadsloket West', adres: 'Bos en Lommerplein 269', postcode: '1055 EJ Amsterdam', maps: 'https://maps.google.com/?q=Bos+en+Lommerplein+269+Amsterdam' },
  { naam: 'Stadsloket Zuid', adres: 'President Kennedylaan 923', postcode: '1079 MZ Amsterdam', maps: 'https://maps.google.com/?q=President+Kennedylaan+923+Amsterdam' },
  { naam: 'Stadsloket Zuidoost', adres: 'Anton de Komplein 150', postcode: '1102 CW Amsterdam', maps: 'https://maps.google.com/?q=Anton+de+Komplein+150+Amsterdam' },
  { naam: 'Stadsloket Weesp', adres: 'Nieuwstraat 70a', postcode: '1381 BD Weesp', maps: 'https://maps.google.com/?q=Nieuwstraat+70a+Weesp' },
];

// ─── Stadsloket detail ────────────────────────────────────────────────────────
function StadsloketDetail({ loket, onTerug }: { loket: typeof STADSLOKETTEN[0], onTerug: () => void }) {
  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stadsloketten</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.paginaTitel}>Bezoek ons</Text>

          <View style={styles.loketHeader}>
            <MaterialIcons name="people" size={28} color={ADAM_BLUE} style={{ marginRight: 12 }} />
            <View>
              <View style={styles.loketTitelRij}>
                <Text style={styles.loketNaam}>{loket.naam}</Text>
                <MaterialIcons name="expand-less" size={22} color={ADAM_BLUE} />
              </View>
              <Text style={styles.loketAdres}>{loket.adres}</Text>
              <Text style={styles.loketAdres}>{loket.postcode}</Text>
            </View>
          </View>

          <Text style={styles.openTekst}>Open tot 20.00 uur</Text>

          <Text style={styles.sectieKop}>Aangepaste openingstijden</Text>
          <View style={styles.bulletRij}>
            <Text style={styles.bullet}>▪</Text>
            <Text style={styles.bulletTekst}>Koningsdag</Text>
          </View>

          <Text style={styles.sectieKop}>Openingstijden</Text>
          <View style={styles.bulletRij}>
            <Text style={styles.bullet}>▪</Text>
            <Text style={styles.bulletTekst}>Maandag, dinsdag, woensdag en vrijdag van 09.00 tot 17.00 uur</Text>
          </View>
          <View style={styles.bulletRij}>
            <Text style={styles.bullet}>▪</Text>
            <Text style={styles.bulletTekst}>Donderdag van 09.00 tot 20.00 uur</Text>
          </View>

          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => Linking.openURL(loket.maps)}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineBtnTekst}>Route bekijken</Text>
            <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Stadsloketten lijst ──────────────────────────────────────────────────────
function StadslokettenLijst({ onTerug }: { onTerug: () => void }) {
  const [geselecteerd, setGeselecteerd] = useState<typeof STADSLOKETTEN[0] | null>(null);

  if (geselecteerd) {
    return <StadsloketDetail loket={geselecteerd} onTerug={() => setGeselecteerd(null)} />;
  }

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stadsloketten</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.paginaTitel}>Bezoek ons</Text>
          {STADSLOKETTEN.map((loket, index) => (
            <TouchableOpacity
              key={index}
              style={styles.loketItem}
              onPress={() => setGeselecteerd(loket)}
              activeOpacity={0.7}
            >
              <MaterialIcons name="people" size={26} color={ADAM_BLUE} style={{ marginRight: 16 }} />
              <Text style={styles.loketItemNaam}>{loket.naam}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Hoofdscherm ──────────────────────────────────────────────────────────────
export default function ContactScreen() {
  const router = useRouter();
  const [scherm, setScherm] = useState<'main' | 'stadsloketten'>('main');
  const [gevonden, setGevonden] = useState<'ja' | 'nee' | null>(null);
  const [tekst, setTekst] = useState('');
  const [verstuurd, setVerstuurd] = useState(false);

  if (scherm === 'stadsloketten') {
    return <StadslokettenLijst onTerug={() => setScherm('main')} />;
  }

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Contact</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

          {/* HERO */}
          <View style={styles.heroSection}>
            <Text style={styles.paginaTitel}>Kunnen we u helpen?</Text>
            <Text style={styles.bodyTekst}>
              Heeft u een vraag of wilt u iets weten? Neem op werkdagen contact met ons op.
            </Text>
          </View>

          {/* CONTACT OPTIES */}
          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL('https://formulieren.amsterdam.nl/TriplEforms/DirectRegelen/formulier/nl-NL/evAmsterdam/Contactformulier.aspx/Contactformulier')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="mail-outline" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>Contactformulier</Text>
              <Text style={styles.contactSubtitel}>Reactie binnen 5 werkdagen.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL('tel:14020')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="phone" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>Bel 14 020</Text>
              <Text style={styles.contactSubtitel}>Gemiddeld 5 minuten wachten.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => router.push('/chat')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="chat-bubble-outline" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>Chat</Text>
              <Text style={styles.contactSubtitel}>Direct antwoord van onze digitale assistent of medewerker.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL('https://wa.me/31644440655')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="whatsapp" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>WhatsApp 06 4444 0655</Text>
              <Text style={styles.contactSubtitel}>Reactie binnen 1 werkdag.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => setScherm('stadsloketten')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="account-balance" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>Stadsloketten</Text>
              <Text style={styles.contactSubtitel}>Kom langs bij 1 van onze Stadsloketten.</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL('http://mijn.amsterdam.nl/?app_from=1&app_module=contact')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="account-circle" size={28} color={ADAM_BLUE} style={styles.contactIcon} />
            <View style={styles.contactTekstContainer}>
              <Text style={styles.contactTitel}>Mijn Amsterdam</Text>
              <Text style={styles.contactSubtitel}>Uw persoonlijke online pagina bij de gemeente Amsterdam.</Text>
            </View>
            <MaterialIcons name="open-in-new" size={20} color={ADAM_BLUE} />
          </TouchableOpacity>

          {/* BLAUW BLOK */}
          <View style={styles.nieuwsbriefBlok}>
            <Text style={styles.nieuwsbriefTitel}>Blijf op de hoogte!</Text>
            <Text style={styles.nieuwsbriefTekst}>
              Schrijf u nu in voor de Nieuwsbrief Amsterdam en ontvang wekelijks nieuws, tips en mooie verhalen over de stad en uw stadsdeel.
            </Text>
            <TouchableOpacity
              style={styles.nieuwsbriefBtn}
              onPress={() => Linking.openURL('https://www.amsterdam.nl/nieuwsbrief/')}
              activeOpacity={0.8}
            >
              <Text style={styles.nieuwsbriefBtnTekst}>Ik wil de nieuwsbrief</Text>
              <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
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
                onPress={() => { setGevonden('nee'); setTekst(''); setVerstuurd(false); }}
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
  contentContainer: { paddingBottom: 40 },

  // Hero
  heroSection: { paddingHorizontal: 20, paddingVertical: 20 },
  paginaTitel: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  bodyTekst: { fontSize: 17, color: ADAM_BLACK, lineHeight: 26, marginBottom: 16 },

  // Contact items
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  contactIcon: { marginRight: 16, flexShrink: 0 },
  contactTekstContainer: { flex: 1, marginRight: 8 },
  contactTitel: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE, marginBottom: 4 },
  contactSubtitel: { fontSize: 14, color: ADAM_BLACK, lineHeight: 20 },

  // Nieuwsbrief blok
  nieuwsbriefBlok: {
    backgroundColor: ADAM_BLUE,
    marginHorizontal: 20,
    borderRadius: 4,
    padding: 24,
    marginTop: 8,
    marginBottom: 24,
  },
  nieuwsbriefTitel: { fontSize: 24, fontWeight: '900', color: 'white', marginBottom: 12 },
  nieuwsbriefTekst: { fontSize: 16, color: 'white', lineHeight: 24, marginBottom: 20 },
  nieuwsbriefBtn: {
    backgroundColor: 'white',
    paddingVertical: 14,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  nieuwsbriefBtnTekst: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },

  // Feedback
  feedbackContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  feedbackVraag: { fontSize: 17, fontWeight: '800', color: ADAM_BLACK, marginBottom: 16 },
  feedbackSubVraag: { fontSize: 16, fontWeight: '700', color: ADAM_BLACK, marginBottom: 10 },
  optioneel: { fontWeight: '400', color: '#666' },
  jaNeeRij: { flexDirection: 'row', gap: 12, marginBottom: 16 },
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
  textArea: {
    borderWidth: 1,
    borderColor: ADAM_BLUE,
    padding: 12,
    fontSize: 16,
    height: 130,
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
  bevestigingTekst: { fontSize: 16, color: ADAM_BLUE, fontWeight: '600' },

  // Stadsloket lijst
  loketItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 4,
  },
  loketItemNaam: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE },

  // Stadsloket detail
  loketHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
  loketTitelRij: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  loketNaam: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE },
  loketAdres: { fontSize: 15, color: ADAM_BLACK },
  openTekst: { fontSize: 15, fontWeight: '700', color: ADAM_GREEN, marginBottom: 20 },
  sectieKop: { fontSize: 20, fontWeight: '800', color: ADAM_BLACK, marginBottom: 12, marginTop: 8 },
  bulletRij: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-start' },
  bullet: { fontSize: 16, color: ADAM_BLACK, marginRight: 10, marginTop: 2 },
  bulletTekst: { flex: 1, fontSize: 16, color: ADAM_BLACK, lineHeight: 24 },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  outlineBtnTekst: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
});