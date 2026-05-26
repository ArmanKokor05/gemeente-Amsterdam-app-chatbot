// app/(tabs)/werkzaamheden-detail.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';

const NIEUWS = [
  {
    id: '1',
    datum: '17 december 2025',
    titel: 'Omleiding ingesteld',
    image: 'https://images.unsplash.com/photo-1573108724029-4c46571d6490?w=800',
  },
  {
    id: '2',
    datum: '3 november 2025',
    titel: 'Start werkzaamheden',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
  },
];

export default function WerkzaamhedenDetailScreen() {
  const router = useRouter();
  const { titel, type, afstand, image } = useLocalSearchParams();
  const [volgend, setVolgend] = useState(false);
  const [volgers, setVolgers] = useState(40);

  const handleVolgen = () => {
    setVolgend(!volgend);
    setVolgers(volgend ? volgers - 1 : volgers + 1);
  };

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={22} color={ADAM_BLUE} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Project</Text>
          <TouchableOpacity onPress={() => router.push('/chat')} style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

          {/* GROTE FOTO */}
          <Image
            source={{ uri: image as string }}
            style={styles.heroFoto}
            resizeMode="cover"
          />

          <View style={styles.body}>

            {/* VOLGEN */}
            <View style={styles.volgenRij}>
              <TouchableOpacity
                style={[styles.volgenBtn, volgend && styles.volgenBtnActief]}
                onPress={handleVolgen}
                activeOpacity={0.8}
              >
                <MaterialIcons
                  name={volgend ? "check" : "add"}
                  size={18}
                  color={volgend ? "white" : ADAM_BLUE}
                />
                <Text style={[styles.volgenTekst, volgend && styles.volgenTekstActief]}>
                  {volgend ? 'Volgend' : 'Volgen'}
                </Text>
              </TouchableOpacity>
              <Text style={styles.volgersTekst}>{volgers} volgers</Text>
            </View>

            {/* TITEL */}
            <Text style={styles.titel}>{titel}</Text>
            <Text style={styles.type}>{type}</Text>

            {/* NAVIGATIE ITEMS */}
            <View style={styles.navigatieContainer}>
              {['Over dit project', 'Planning', 'Contact'].map((item) => (
                <TouchableOpacity key={item} style={styles.navigatieItem} activeOpacity={0.7}>
                  <Text style={styles.navigatieTekst}>{item}</Text>
                  <MaterialIcons name="chevron-right" size={22} color={ADAM_BLUE} />
                </TouchableOpacity>
              ))}
            </View>

            {/* NIEUWS */}
            <Text style={styles.nieuwsTitel}>Nieuws</Text>
            {NIEUWS.map((item) => (
              <View key={item.id} style={styles.nieuwsItem}>
                <View style={styles.nieuwsLijn} />
                <View style={styles.nieuwsContent}>
                  <Text style={styles.nieuwsDatum}>{item.datum}</Text>
                  <Text style={styles.nieuwsItemTitel}>{`${titel}, ${item.titel}`}</Text>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.nieuwsFoto}
                    resizeMode="cover"
                  />
                </View>
              </View>
            ))}

            {/* AI ASSISTENT */}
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
  heroFoto: { width: '100%', height: 220 },
  body: { padding: 20 },

  // Volgen
  volgenRij: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  volgenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  volgenBtnActief: { backgroundColor: ADAM_BLUE },
  volgenTekst: { color: ADAM_BLUE, fontWeight: '600', fontSize: 15 },
  volgenTekstActief: { color: 'white' },
  volgersTekst: { fontSize: 15, color: ADAM_BLACK },

  // Titel
  titel: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 4 },
  type: { fontSize: 16, fontWeight: '700', color: ADAM_BLACK, marginBottom: 24 },

  // Navigatie
  navigatieContainer: { marginBottom: 28 },
  navigatieItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  navigatieTekst: { fontSize: 16, color: ADAM_BLUE, fontWeight: '600' },

  // Nieuws
  nieuwsTitel: { fontSize: 22, fontWeight: '900', color: ADAM_BLACK, marginBottom: 16 },
  nieuwsItem: { flexDirection: 'row', marginBottom: 20 },
  nieuwsLijn: { width: 3, backgroundColor: ADAM_BLACK, marginRight: 12, borderRadius: 2 },
  nieuwsContent: { flex: 1 },
  nieuwsDatum: { fontSize: 14, color: '#666', marginBottom: 4 },
  nieuwsItemTitel: { fontSize: 16, color: ADAM_BLUE, fontWeight: '600', marginBottom: 8 },
  nieuwsFoto: { width: '70%', height: 120, borderRadius: 4 },

  // Knop
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: ADAM_BLUE,
    paddingVertical: 16,
    borderRadius: 6,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  outlineBtnText: { color: ADAM_BLUE, fontSize: 16, fontWeight: '600' },
});