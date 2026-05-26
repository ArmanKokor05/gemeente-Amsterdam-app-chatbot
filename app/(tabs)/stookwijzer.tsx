import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

// ─── Slim stoken ─────────────────────────────────────────────────────────────
function SlimStoken({ onTerug }: { onTerug: () => void }) {
  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Slim stoken</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.paginaTitel}>Tips slim stoken</Text>
          {[
            'Wilt u toch stoken? Doe het dan zo schoon mogelijk. Stook alleen schoon, droog en gekloofd kachelhout.',
            'Zorg voor genoeg luchttoevoer tijdens het stoken en het uitbranden.',
            'Stook niet bij windstil of mistig weer.',
            'Zorg voor voldoende frisse lucht in de ruimte waar gestookt wordt.',
            'Stop op tijd met stoken. Dovend vuur rookt nog lang na.',
            'Laat de schoorsteen elk jaar vegen.',
          ].map((tip, i) => (
            <View key={i} style={styles.bulletRij}>
              <Text style={styles.bullet}>▪</Text>
              <Text style={styles.bulletTekst}>{tip}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Gezondheidsrisico's ──────────────────────────────────────────────────────
function Gezondheid({ onTerug }: { onTerug: () => void }) {
  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gezondheidsrisico's</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.paginaTitel}>Rook van hout is slecht voor uw gezondheid</Text>
          <Text style={styles.bodyTekst}>
            Rook bevat fijnstof. Dit kan zorgen voor hoesten, benauwdheid en prikkende ogen, keel of luchtwegen. Als u vaak rook inademt, heeft u meer kans op hart- en longziekten. Houtrook is ook slecht voor het milieu: 1 avond stoken veroorzaakt evenveel fijnstof als een autorit van 1000 kilometer.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Overlast melden ──────────────────────────────────────────────────────────
function OverlastMelden({ onTerug, onMeldGemeente }: { onTerug: () => void, onMeldGemeente: () => void }) {
  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Overlast melden</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.paginaTitel}>Heeft u last van rook?</Text>
          <Text style={styles.bodyTekst}>
            U kunt overlast door houtstook melden bij het RIVM of bij de gemeente. Kies hieronder wat bij uw situatie past.
          </Text>

          <Text style={styles.sectieKop}>Rook van een huis, tuin of boot</Text>
          <Text style={styles.bodyTekst}>
            Meld dit bij het RIVM, zodat zij een beter beeld krijgen van de overlast door hout stoken in Nederland.
          </Text>
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => Linking.openURL('https://www.atlasleefomgeving.nl/stookwijzer')}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineBtnTekst}>Meld bij het RIVM</Text>
            <MaterialIcons name="open-in-new" size={16} color={ADAM_BLUE} style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          <Text style={styles.sectieKop}>Rook op straat of in een park</Text>
          <Text style={styles.bodyTekst}>
            Meld dit bij de gemeente. Wij onderzoeken wat er aan de hand is.
          </Text>
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={onMeldGemeente}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineBtnTekst}>Meld bij de gemeente</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Kies adres ───────────────────────────────────────────────────────────────
function KiesAdres({ onTerug, onKiesAdres }: { onTerug: () => void, onKiesAdres: (adres: string) => void }) {
  const [zoekterm, setZoekterm] = useState('');

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onTerug} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Kies adres</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.zoekContainer}>
          <TextInput
            style={styles.zoekInput}
            placeholder="Vul uw straatnaam of postcode in"
            value={zoekterm}
            onChangeText={setZoekterm}
            autoFocus
            placeholderTextColor="#999"
            onSubmitEditing={() => zoekterm.trim() && onKiesAdres(zoekterm)}
          />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <TouchableOpacity style={styles.adresOptie} onPress={() => onKiesAdres('Mijn adres')}>
            <MaterialIcons name="home" size={26} color={ADAM_BLUE} style={{ marginRight: 16 }} />
            <View>
              <Text style={styles.adresOptieTitle}>Mijn adres</Text>
              <Text style={styles.adresOptieSubtitel}>Vul een adres in</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.adresOptie} onPress={() => onKiesAdres('Mijn huidige locatie')}>
            <MaterialIcons name="near-me" size={26} color={ADAM_BLUE} style={{ marginRight: 16 }} />
            <View>
              <Text style={styles.adresOptieTitle}>Mijn huidige locatie</Text>
              <Text style={styles.adresOptieSubtitel}>Geef uw locatie door</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ─── Hoofdscherm ──────────────────────────────────────────────────────────────
export default function StookwijzerScreen() {
  const router = useRouter();
  const [scherm, setScherm] = useState<'main' | 'slim' | 'gezondheid' | 'overlast' | 'adres'>('main');
  const [adres, setAdres] = useState('');

  if (scherm === 'slim') return <SlimStoken onTerug={() => setScherm('main')} />;
  if (scherm === 'gezondheid') return <Gezondheid onTerug={() => setScherm('main')} />;
  if (scherm === 'overlast') return (
    <OverlastMelden
      onTerug={() => setScherm('main')}
      onMeldGemeente={() => router.push('/melding')}
    />
  );
  if (scherm === 'adres') return (
    <KiesAdres
      onTerug={() => setScherm('main')}
      onKiesAdres={(a) => { setAdres(a); setScherm('main'); }}
    />
  );

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stookwijzer</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          {/* ADRES BALK */}
          <TouchableOpacity style={styles.adresBalk} onPress={() => setScherm('adres')}>
            <MaterialIcons name="place" size={22} color={ADAM_BLUE} style={{ marginRight: 10 }} />
            <Text style={styles.adresBalkTekst}>{adres || 'Adres invullen'}</Text>
            <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>

          {/* STOOKINFORMATIE */}
          <View style={styles.section}>
            <Text style={styles.paginaTitel}>Stookinformatie</Text>
            <Text style={styles.bodyTekst}>
              Kies uw adres om het stookadvies voor vandaag te bekijken.
            </Text>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => setScherm('adres')} activeOpacity={0.8}>
              <Text style={styles.primaryBtnTekst}>Adres invullen</Text>
            </TouchableOpacity>
          </View>

          {/* NAVIGATIE ITEMS - geen lijntjes */}
          <TouchableOpacity style={styles.navigatieItem} onPress={() => setScherm('slim')} activeOpacity={0.8}>
            <MaterialCommunityIcons name="lightbulb-on-outline" size={32} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Slim stoken</Text>
              <Text style={styles.navSubtitel}>Wilt u toch stoken? Doe het dan zo schoon mogelijk. Lees de tips over slim stoken.</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navigatieItem} onPress={() => setScherm('gezondheid')} activeOpacity={0.8}>
            <MaterialIcons name="medical-services" size={32} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Rook van hout is ongezond</Text>
              <Text style={styles.navSubtitel}>Lees wat rook doet met u en uw buren.</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navigatieItem} onPress={() => setScherm('overlast')} activeOpacity={0.8}>
            <MaterialIcons name="warning-amber" size={32} color={ADAM_BLUE} style={styles.navIcon} />
            <View style={styles.navTekstContainer}>
              <Text style={styles.navTitel}>Overlast melden</Text>
              <Text style={styles.navSubtitel}>Heeft u last van rook?</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>

          {/* AI ASSISTENT */}
          <View style={styles.section}>
            <Text style={styles.paginaTitel}>Vragen over stoken?</Text>
            <Text style={styles.bodyTekst}>
              Onze digitale assistent helpt u snel met al uw vragen over de stookwijzer in Amsterdam.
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
  headerTitle: { fontSize: 17, fontWeight: '700', color: ADAM_BLACK, textAlign: 'center' },
  content: { flex: 1 },
  contentContainer: { paddingBottom: 40 },

  // Adres balk
  adresBalk: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 4,
  },
  adresBalkTekst: { flex: 1, color: ADAM_BLUE, fontSize: 16, fontWeight: '500' },

  // Sectie
  section: { paddingHorizontal: 20, paddingVertical: 20 },
  paginaTitel: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 14 },
  bodyTekst: { fontSize: 17, color: ADAM_BLACK, lineHeight: 28, marginBottom: 20 },
  sectieKop: { fontSize: 20, fontWeight: '800', color: ADAM_BLACK, marginBottom: 12, marginTop: 8 },

  // Knoppen
  primaryBtn: {
    backgroundColor: ADAM_BLUE,
    paddingVertical: 18,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnTekst: { color: 'white', fontSize: 16, fontWeight: '600' },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  outlineBtnTekst: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },

  // Navigatie items - geen lijntjes
  navigatieItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  navIcon: { marginRight: 18, flexShrink: 0 },
  navTekstContainer: { flex: 1, marginRight: 8 },
  navTitel: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE, marginBottom: 6 },
  navSubtitel: { fontSize: 15, color: ADAM_BLACK, lineHeight: 22 },

  // Bullets
  bulletRij: { flexDirection: 'row', marginBottom: 20, alignItems: 'flex-start' },
  bullet: { fontSize: 16, color: ADAM_BLACK, marginRight: 12, marginTop: 2 },
  bulletTekst: { flex: 1, fontSize: 17, color: ADAM_BLACK, lineHeight: 28 },

  // Zoek
  zoekContainer: { paddingHorizontal: 15, paddingVertical: 10 },
  zoekInput: {
    borderWidth: 2,
    borderColor: ADAM_BLUE,
    padding: 14,
    fontSize: 16,
    color: ADAM_BLACK,
  },

  // Adres opties
  adresOptie: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 4,
  },
  adresOptieTitle: { fontSize: 16, fontWeight: '700', color: ADAM_BLUE, marginBottom: 4 },
  adresOptieSubtitel: { fontSize: 14, color: ADAM_BLACK },
});