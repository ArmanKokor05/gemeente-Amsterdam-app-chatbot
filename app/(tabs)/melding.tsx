import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Linking, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

const DIT_KUNT_U_MELDEN = [
  'afval op straat',
  'volle of kapotte afvalcontainers en prullenbakken',
  'kapotte fietsen',
  'geluidsoverlast',
  'losse stoeptegels',
  'kapotte verkeerslichten, lantaarnpalen en klokken',
  'overlast van verkeer',
  'overlast van mensen',
  'hondenpoep',
  'graffiti of vandalisme',
  'wateroverlast',
  'overlast van dieren',
];

// ─── Stappen indicator ───────────────────────────────────────────────────────
function StappenIndicator({ huidigStap }: { huidigStap: number }) {
  return (
    <View style={styles.stappenRij}>
      {[1, 2, 3, 4].map((stap, index) => (
        <React.Fragment key={stap}>
          <View style={[styles.stapCircle, stap <= huidigStap && styles.stapCircleActief]}>
            <Text style={[styles.stapNummer, stap <= huidigStap && styles.stapNummerActief]}>
              {stap}
            </Text>
          </View>
          {index < 3 && (
            <View style={[styles.stapLijn, stap < huidigStap && styles.stapLijnActief]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

// ─── Stap 1 ──────────────────────────────────────────────────────────────────
function Stap1({ omschrijving, setOmschrijving, onVolgende }: any) {
  return (
    <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
      <StappenIndicator huidigStap={1} />
      <Text style={styles.stapTitel}>1. Beschrijf uw melding</Text>
      <Text style={styles.stapTekst}>
        Voordat u een melding doet kunt u op de{' '}
        <Text style={styles.link} onPress={() => Linking.openURL('https://meldingen.amsterdam.nl/meldingenkaart')}>
          meldingenkaart
        </Text>
        {' '}zien welke meldingen bekend zijn bij de gemeente.
      </Text>

      <Text style={styles.label}>Waar gaat het om?</Text>
      <Text style={styles.subLabel}>Typ geen persoonsgegevens in deze omschrijving. We vragen dit later in dit formulier aan u.</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={6}
        value={omschrijving}
        onChangeText={setOmschrijving}
        maxLength={1000}
        textAlignVertical="top"
      />
      <Text style={styles.tekensTeller}>{omschrijving.length}/1000 tekens</Text>

      <Text style={styles.label}>Foto's toevoegen <Text style={styles.optioneel}>(niet verplicht)</Text></Text>
      <Text style={styles.subLabel}>Voeg een foto toe om de situatie te verduidelijken</Text>
      <View style={styles.fotoRij}>
        <TouchableOpacity style={styles.fotoSlot}>
          <MaterialIcons name="add-circle-outline" size={32} color={ADAM_BLUE} />
        </TouchableOpacity>
        <View style={[styles.fotoSlot, styles.fotoSlotLeeg]} />
        <View style={[styles.fotoSlot, styles.fotoSlotLeeg]} />
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={onVolgende} activeOpacity={0.8}>
        <Text style={styles.primaryBtnText}>Volgende</Text>
      </TouchableOpacity>

      <Text style={styles.helpTekst}>
        Heeft u een vraag of heeft u ondersteuning nodig bij het invullen van dit formulier? Bel het telefoonnummer{' '}
        <Text style={styles.link} onPress={() => Linking.openURL('tel:14020')}>14 020</Text>.{'\n'}
        Wij zijn bereikbaar van maandag tot en met vrijdag van 08.00 tot 18.00 uur.
      </Text>
    </ScrollView>
  );
}

// ─── Stap 2 ──────────────────────────────────────────────────────────────────
function Stap2({ wanneer, setWanneer, onVolgende }: any) {
  return (
    <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
      <StappenIndicator huidigStap={2} />
      <Text style={styles.stapTitel}>2. Locatie en vragen</Text>

      <Text style={styles.label}>Waar is het?</Text>
      <View style={styles.kaartContainer}>
        <View style={styles.kaartPlaceholder}>
          <MaterialIcons name="map" size={48} color="#CCCCCC" />
          <TouchableOpacity style={styles.kiesLocatieBtn}>
            <Text style={styles.kiesLocatieTekst}>Kies locatie</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.label}>Wanneer was het? <Text style={styles.optioneel}>(niet verplicht)</Text></Text>
      {['nu', 'eerder'].map((optie) => (
        <TouchableOpacity
          key={optie}
          style={styles.radioRij}
          onPress={() => setWanneer(optie)}
        >
          <View style={[styles.radioCircle, wanneer === optie && styles.radioCircleActief]}>
            {wanneer === optie && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.radioTekst}>{optie === 'nu' ? 'Nu' : 'Eerder'}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.primaryBtn} onPress={onVolgende} activeOpacity={0.8}>
        <Text style={styles.primaryBtnText}>Volgende</Text>
      </TouchableOpacity>

      <Text style={styles.helpTekst}>
        Heeft u een vraag of heeft u ondersteuning nodig bij het invullen van dit formulier? Bel het telefoonnummer{' '}
        <Text style={styles.link} onPress={() => Linking.openURL('tel:14020')}>14 020</Text>.{'\n'}
        Wij zijn bereikbaar van maandag tot en met vrijdag van 08.00 tot 18.00 uur.
      </Text>
    </ScrollView>
  );
}

// ─── Stap 3 ──────────────────────────────────────────────────────────────────
function Stap3({ telefoon, setTelefoon, email, setEmail, toestemming, setToestemming, onVolgende }: any) {
  return (
    <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
      <StappenIndicator huidigStap={3} />
      <Text style={styles.stapTitel}>3. Contactgegevens</Text>
      <Text style={styles.stapTekst}>
        Mogen we u bellen voor vragen? En op de hoogte houden via e-mail?
      </Text>
      <Text style={styles.stapTekst}>
        Vaak hebben we nog een vraag. Daarmee kunnen we het probleem sneller of beter oplossen. Of we willen iets uitleggen. Wij willen u dan graag even bellen. Of anders e-mailen wij u.{'\n'}
        Wij gebruiken uw telefoonnummer en e-mailadres alléén voor deze melding.
      </Text>

      <Text style={styles.label}>Wat is uw telefoonnummer? <Text style={styles.optioneel}>(niet verplicht)</Text></Text>
      <TextInput style={styles.input} value={telefoon} onChangeText={setTelefoon} keyboardType="phone-pad" />

      <Text style={styles.label}>Wat is uw e-mailadres? <Text style={styles.optioneel}>(niet verplicht)</Text></Text>
      <TextInput style={styles.inputWide} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

      <Text style={styles.doorstuurTitel}>Mogen we uw melding doorsturen?</Text>
      <Text style={styles.stapTekst}>
        Soms kan de gemeente niets doen. Een andere organisatie moet dan aan het werk. Als dat zo is kunnen wij uw melding soms doorsturen. Wij sturen uw telefoonnummer of e-mailadres mee. Maar dat doen we alleen als u dat goed vindt.
      </Text>

      <TouchableOpacity style={styles.checkboxRij} onPress={() => setToestemming(!toestemming)} activeOpacity={0.8}>
        <View style={[styles.checkbox, toestemming && styles.checkboxActief]}>
          {toestemming && <MaterialIcons name="check" size={16} color="white" />}
        </View>
        <Text style={styles.checkboxTekst}>
          Ja, ik geef de gemeente Amsterdam toestemming om mijn melding door te sturen naar andere organisaties als de melding niet voor de gemeente is bestemd.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.primaryBtn} onPress={onVolgende} activeOpacity={0.8}>
        <Text style={styles.primaryBtnText}>Volgende</Text>
      </TouchableOpacity>

      <Text style={styles.helpTekst}>
        Heeft u een vraag of heeft u ondersteuning nodig bij het invullen van dit formulier? Bel het telefoonnummer{' '}
        <Text style={styles.link} onPress={() => Linking.openURL('tel:14020')}>14 020</Text>.{'\n'}
        Wij zijn bereikbaar van maandag tot en met vrijdag van 08.00 tot 18.00 uur.
      </Text>
    </ScrollView>
  );
}

// ─── Stap 4 ──────────────────────────────────────────────────────────────────
function Stap4({ omschrijving, wanneer, telefoon, email, onVerstuur, onWijzig }: any) {
  return (
    <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
      <StappenIndicator huidigStap={4} />
      <Text style={styles.stapTitel}>4. Versturen</Text>
      <Text style={styles.stapTekst}>Controleer uw gegevens en verstuur uw melding.</Text>

      <View style={styles.scheidingslijn} />

      <View style={styles.overzichtBlok}>
        <Text style={styles.overzichtTitel}>1. Beschrijf uw melding</Text>
        <Text style={styles.overzichtLabel}>Waar gaat het over?</Text>
        <Text style={styles.overzichtWaarde}>{omschrijving || '-'}</Text>
        <TouchableOpacity onPress={() => onWijzig(1)}>
          <Text style={styles.wijzigLink}>Wijzig uw melding</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scheidingslijn} />

      <View style={styles.overzichtBlok}>
        <Text style={styles.overzichtTitel}>2. Locatie en vragen</Text>
        <Text style={styles.overzichtLabel}>Waar is het?</Text>
        <Text style={styles.overzichtWaarde}>Wibautstraat 3C, 1091GH Amsterdam</Text>
        <Text style={styles.overzichtLabel}>Wanneer was het?</Text>
        <Text style={styles.overzichtWaarde}>{wanneer === 'nu' ? 'Nu' : 'Eerder'}</Text>
        <TouchableOpacity onPress={() => onWijzig(2)}>
          <Text style={styles.wijzigLink}>Wijzig locatie en vragen</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scheidingslijn} />

      <View style={styles.overzichtBlok}>
        <Text style={styles.overzichtTitel}>3. Contactgegevens</Text>
        {telefoon || email ? (
          <>
            {telefoon ? <Text style={styles.overzichtWaarde}>{telefoon}</Text> : null}
            {email ? <Text style={styles.overzichtWaarde}>{email}</Text> : null}
          </>
        ) : (
          <Text style={styles.overzichtWaarde}>U hebt geen contactgegevens ingevuld. We kunnen u niet laten weten wat wij hebben gedaan met uw melding.</Text>
        )}
        <TouchableOpacity onPress={() => onWijzig(3)}>
          <Text style={styles.wijzigLink}>Wijzig contactgegevens</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scheidingslijn} />

      <TouchableOpacity style={styles.primaryBtn} onPress={onVerstuur} activeOpacity={0.8}>
        <Text style={styles.primaryBtnText}>Verstuur</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── Bevestiging ─────────────────────────────────────────────────────────────
function Bevestiging({ onNieuw }: any) {
  return (
    <View style={styles.bevestigingContainer}>
      <MaterialIcons name="check-circle" size={80} color={ADAM_BLUE} />
      <Text style={styles.bevestigingTitel}>Melding verstuurd!</Text>
      <Text style={styles.bevestigingTekst}>
        Bedankt voor uw melding. De gemeente Amsterdam gaat ermee aan de slag.
      </Text>
      <TouchableOpacity style={styles.primaryBtn} onPress={onNieuw} activeOpacity={0.8}>
        <Text style={styles.primaryBtnText}>Nieuwe melding doen</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Landingspagina ───────────────────────────────────────────────────────────
function Landingspagina({ onStart, router }: any) {
  const [modalZichtbaar, setModalZichtbaar] = useState(false);

  return (
    <>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.landingTitel}>Een melding doen</Text>
        <Text style={styles.stapTekst}>
          Ziet u iets dat de gemeente moet opruimen of repareren? Doe een melding.
        </Text>

        {/* Dit kunt u melden */}
        <TouchableOpacity style={styles.uitklapLink} onPress={() => setModalZichtbaar(true)}>
          <Text style={styles.link}>Dit kunt u melden </Text>
          <MaterialIcons name="expand-more" size={18} color={ADAM_BLUE} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryBtn} onPress={onStart} activeOpacity={0.8}>
          <Text style={styles.primaryBtnText}>Melding doen</Text>
        </TouchableOpacity>

        <Text style={styles.sectieKop}>Meldingenkaart</Text>
        <Text style={styles.stapTekst}>
          Bekijk eerst de meldingenkaart om te zien welke meldingen al bekend zijn bij de gemeente.
        </Text>
        <TouchableOpacity
          style={styles.outlineBtn}
          onPress={() => Linking.openURL('https://meldingen.amsterdam.nl/meldingenkaart')}
          activeOpacity={0.8}
        >
          <Text style={styles.outlineBtnText}>Meldingenkaart</Text>
          <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
        </TouchableOpacity>

        <Text style={styles.sectieKop}>Melding volgen</Text>
        <Text style={styles.stapTekst}>
          U kunt uw melding volgen via Mijn meldingen.
        </Text>
        <TouchableOpacity
          style={styles.outlineBtn}
          onPress={() => Linking.openURL('https://meldingen.amsterdam.nl/mijn-meldingen/login?app_from=1&app_module=report-problem')}
          activeOpacity={0.8}
        >
          <Text style={styles.outlineBtnText}>Mijn meldingen</Text>
          <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
        </TouchableOpacity>

        {/* AI Assistent knop */}
        <Text style={styles.sectieKop}>Vragen over uw melding?</Text>
        <Text style={styles.stapTekst}>
          Onze digitale assistent helpt u snel met al uw vragen over meldingen in Amsterdam.
        </Text>
        <TouchableOpacity
          style={styles.outlineBtn}
          onPress={() => router.push('/chat')}
          activeOpacity={0.8}
        >
          <Text style={styles.outlineBtnText}>Stel een vraag aan onze assistent</Text>
          <MaterialIcons name="chat" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </ScrollView>

      {/* MODAL - Dit kunt u melden */}
      <Modal
        visible={modalZichtbaar}
        animationType="slide"
        transparent
        onRequestClose={() => setModalZichtbaar(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalZichtbaar(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitel}>Dit kunt u melden</Text>
            {DIT_KUNT_U_MELDEN.map((item, index) => (
              <View key={index} style={styles.modalItem}>
                <MaterialIcons name="square" size={8} color={ADAM_BLACK} style={{ marginTop: 5, marginRight: 10 }} />
                <Text style={styles.modalItemTekst}>{item}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

// ─── Hoofdscherm ─────────────────────────────────────────────────────────────
export default function MeldingScreen() {
  const router = useRouter();
  const [stap, setStap] = useState(0);
  const [omschrijving, setOmschrijving] = useState('');
  const [wanneer, setWanneer] = useState('nu');
  const [telefoon, setTelefoon] = useState('');
  const [email, setEmail] = useState('');
  const [toestemming, setToestemming] = useState(false);
  const [verstuurd, setVerstuurd] = useState(false);

  const reset = () => {
    setStap(0);
    setOmschrijving('');
    setWanneer('nu');
    setTelefoon('');
    setEmail('');
    setToestemming(false);
    setVerstuurd(false);
  };

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => stap > 0 ? setStap(stap - 1) : router.back()}
            style={styles.backButton}
          >
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Melding doen</Text>
          <TouchableOpacity onPress={() => router.push('/chat')} style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
          </TouchableOpacity>
        </View>

        {verstuurd ? (
          <Bevestiging onNieuw={reset} />
        ) : stap === 0 ? (
          <Landingspagina onStart={() => setStap(1)} router={router} />
        ) : stap === 1 ? (
          <Stap1 omschrijving={omschrijving} setOmschrijving={setOmschrijving} onVolgende={() => setStap(2)} />
        ) : stap === 2 ? (
          <Stap2 wanneer={wanneer} setWanneer={setWanneer} onVolgende={() => setStap(3)} />
        ) : stap === 3 ? (
          <Stap3 telefoon={telefoon} setTelefoon={setTelefoon} email={email} setEmail={setEmail} toestemming={toestemming} setToestemming={setToestemming} onVolgende={() => setStap(4)} />
        ) : (
          <Stap4 omschrijving={omschrijving} wanneer={wanneer} telefoon={telefoon} email={email} onVerstuur={() => setVerstuurd(true)} onWijzig={(s: number) => setStap(s)} />
        )}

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
  contentContainer: { padding: 20, paddingBottom: 40 },

  // Stappen
  stappenRij: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  stapCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#CCCCCC', justifyContent: 'center', alignItems: 'center' },
  stapCircleActief: { backgroundColor: ADAM_BLUE },
  stapNummer: { fontSize: 15, fontWeight: '700', color: 'white' },
  stapNummerActief: { color: 'white' },
  stapLijn: { flex: 1, height: 2, backgroundColor: '#CCCCCC' },
  stapLijnActief: { backgroundColor: ADAM_BLUE },

  // Teksten
  stapTitel: { fontSize: 26, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  stapTekst: { fontSize: 16, color: ADAM_BLACK, lineHeight: 24, marginBottom: 16 },
  label: { fontSize: 15, fontWeight: '700', color: ADAM_BLACK, marginBottom: 6, marginTop: 16 },
  subLabel: { fontSize: 13, color: '#666', marginBottom: 8 },
  optioneel: { fontWeight: '400', color: '#666' },
  link: { color: ADAM_BLUE, textDecorationLine: 'underline' },

  // Formulier
  textArea: { borderWidth: 1, borderColor: ADAM_BLACK, padding: 12, fontSize: 16, height: 140, textAlignVertical: 'top' },
  tekensTeller: { fontSize: 13, color: '#666', marginTop: 4, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: ADAM_BLACK, padding: 10, fontSize: 16, width: '55%', marginBottom: 8 },
  inputWide: { borderWidth: 1, borderColor: ADAM_BLACK, padding: 10, fontSize: 16, marginBottom: 8 },

  // Foto's
  fotoRij: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  fotoSlot: { width: 100, height: 100, borderWidth: 1.5, borderColor: ADAM_BLUE, borderStyle: 'dashed', borderRadius: 4, justifyContent: 'center', alignItems: 'center' },
  fotoSlotLeeg: { borderColor: '#CCCCCC' },

  // Radio
  radioRij: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  radioCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#666', justifyContent: 'center', alignItems: 'center' },
  radioCircleActief: { borderColor: ADAM_BLUE },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: ADAM_BLUE },
  radioTekst: { fontSize: 16, color: ADAM_BLACK },

  // Checkbox
  checkboxRij: { flexDirection: 'row', gap: 12, backgroundColor: '#F3F3F3', padding: 16, borderRadius: 4, marginBottom: 24 },
  checkbox: { width: 24, height: 24, borderWidth: 2, borderColor: '#666', borderRadius: 3, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  checkboxActief: { backgroundColor: ADAM_BLUE, borderColor: ADAM_BLUE },
  checkboxTekst: { flex: 1, fontSize: 14, color: ADAM_BLACK, lineHeight: 20 },

  // Kaart
  kaartContainer: { marginBottom: 20 },
  kaartPlaceholder: { height: 200, backgroundColor: '#E8E8E8', justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
  kiesLocatieBtn: { backgroundColor: ADAM_BLUE, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 4, marginTop: 12 },
  kiesLocatieTekst: { color: 'white', fontWeight: '600', fontSize: 15 },

  // Overzicht
  overzichtBlok: { paddingVertical: 16 },
  overzichtTitel: { fontSize: 20, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  overzichtLabel: { fontSize: 14, fontWeight: '700', color: ADAM_BLACK, marginBottom: 4 },
  overzichtWaarde: { fontSize: 15, color: ADAM_BLACK, marginBottom: 8 },
  wijzigLink: { color: ADAM_BLUE, textDecorationLine: 'underline', fontSize: 15, marginTop: 4 },
  scheidingslijn: { height: 1, backgroundColor: '#EEEEEE', marginVertical: 4 },
  doorstuurTitel: { fontSize: 20, fontWeight: '900', color: ADAM_BLACK, marginTop: 20, marginBottom: 10 },

  // Knoppen
  primaryBtn: { backgroundColor: ADAM_BLUE, paddingVertical: 16, borderRadius: 4, alignItems: 'center', marginTop: 24, marginBottom: 16 },
  primaryBtnText: { color: 'white', fontSize: 16, fontWeight: '600' },
  outlineBtn: { borderWidth: 1.5, borderColor: ADAM_BLUE, paddingVertical: 16, borderRadius: 4, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginBottom: 8 },
  outlineBtnText: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },

  // Landing
  landingTitel: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 12 },
  sectieKop: { fontSize: 22, fontWeight: '900', color: ADAM_BLACK, marginTop: 24, marginBottom: 8 },
  uitklapLink: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },

  // Help
  helpTekst: { fontSize: 13, color: '#666', lineHeight: 20, marginTop: 8 },

  // Bevestiging
  bevestigingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40, gap: 16 },
  bevestigingTitel: { fontSize: 26, fontWeight: '900', color: ADAM_BLACK, textAlign: 'center' },
  bevestigingTekst: { fontSize: 16, color: '#666', textAlign: 'center', lineHeight: 24 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, paddingBottom: 40 },
  modalHandle: { width: 40, height: 4, backgroundColor: '#CCCCCC', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  modalTitel: { fontSize: 20, fontWeight: '900', color: ADAM_BLACK, marginBottom: 16 },
  modalItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  modalItemTekst: { fontSize: 16, color: ADAM_BLACK, flex: 1, lineHeight: 24 },
});