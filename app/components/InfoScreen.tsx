import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator, Linking, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Markdown from 'react-native-markdown-display';
import { ragSearch } from '../../lib/rag';
import { chat } from '../../lib/mistral';

const ADAM_RED = '#ec0000';
const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';
const ADAM_BG = '#F3F3F3';

type Props = {
  title: string;
  query: string;
  officialLink: string;
  officialLinkLabel: string;
};

export default function InfoScreen({ title, query, officialLink, officialLinkLabel }: Props) {
  const router = useRouter();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setIsLoading(true);
    setHasError(false);
    setContent('');
    try {
      const { context } = await ragSearch(query, '');

      if (!context || context.length === 0) {
        setContent('');
        setIsLoading(false);
        return;
      }

      let formatted = '';
      await chat(
        context,
        `Schrijf een volledige en duidelijke informatiegids over "${title}" voor inwoners van Amsterdam.
        Gebruik 5 tot 7 kopjes met elk 3-5 zinnen of een korte lijst.
        Behandel: wat het is, wie er recht op heeft, hoe je het aanvraagt of regelt, benodigde documenten, kosten of voorwaarden, en contactinformatie.
        Behoud alle belangrijke links uit de context zodat gebruikers direct door kunnen klikken.
        Gebruik GEEN horizontale lijnen (---) tussen secties.
        Geen navigatiemenu's, geen overbodige herhaling.
        Schrijf in duidelijk Nederlands, toegankelijk voor iedereen.`,
        (chunk) => {
          formatted += chunk;
          setContent(formatted);
        }
      );

    } catch (e) {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        <View style={styles.header}>
          <Image
            source={require('@/assets/images/amsterdam-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.headerIconBtn} onPress={() => router.push('/chat')}>
              <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconBtn}>
              <MaterialIcons name="notifications" size={32} color={ADAM_BLUE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconBtn}>
              <MaterialIcons name="person" size={32} color={ADAM_BLUE} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

          <View style={styles.heroBlock}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <MaterialIcons name="arrow-back" size={22} color={ADAM_BLUE} />
              <Text style={styles.backText}>Terug</Text>
            </TouchableOpacity>
            <Text style={styles.pageTitle}>{title}</Text>
            <View style={styles.divider} />
          </View>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={ADAM_BLUE} />
              <Text style={styles.loadingText}>Informatie ophalen...</Text>
            </View>
          ) : hasError ? (
            <View style={styles.feedbackContainer}>
              <MaterialIcons name="error-outline" size={40} color={ADAM_RED} />
              <Text style={styles.feedbackTitle}>Er ging iets mis</Text>
              <Text style={styles.feedbackText}>Controleer uw internetverbinding en probeer het opnieuw.</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={loadContent}>
                <Text style={styles.retryBtnText}>Opnieuw proberen</Text>
              </TouchableOpacity>
            </View>
          ) : content.length === 0 ? (
            <View style={styles.feedbackContainer}>
              <MaterialIcons name="info-outline" size={40} color={ADAM_BLUE} />
              <Text style={styles.feedbackTitle}>Geen informatie gevonden</Text>
              <Text style={styles.feedbackText}>Bekijk de officiële pagina hieronder voor meer informatie.</Text>
            </View>
          ) : (
            <View style={styles.contentCard}>
              <Markdown style={{
                body: { color: '#333333', fontSize: 15, lineHeight: 26 },
                link: { color: ADAM_BLUE, textDecorationLine: 'underline' },
                bullet_list: { marginLeft: 8, marginTop: 4, marginBottom: 8 },
                ordered_list: { marginLeft: 8, marginTop: 4, marginBottom: 8 },
                list_item: { marginBottom: 6 },
                strong: { fontWeight: '700', color: ADAM_BLACK },
                hr: { backgroundColor: 'transparent', height: 0 },
                heading1: {
                  fontSize: 18,
                  fontWeight: '900',
                  color: ADAM_BLUE,
                  marginTop: 20,
                  marginBottom: 8,
                },
                heading2: {
                  fontSize: 16,
                  fontWeight: '800',
                  color: ADAM_BLUE,
                  marginTop: 16,
                  marginBottom: 6,
                },
                heading3: {
                  fontSize: 15,
                  fontWeight: '700',
                  color: ADAM_BLACK,
                  marginTop: 12,
                  marginBottom: 4,
                },
                paragraph: {
                  marginBottom: 10,
                  marginTop: 0,
                },
              }}>
                {content}
              </Markdown>
            </View>
          )}

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.officialBtn}
              onPress={() => Linking.openURL(officialLink)}
              activeOpacity={0.8}
            >
              <MaterialIcons name="open-in-new" size={20} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.officialBtnText}>{officialLinkLabel}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.chatBtn}
              onPress={() => router.push('/chat')}
              activeOpacity={0.8}
            >
              <MaterialIcons name="chat" size={20} color={ADAM_BLUE} style={{ marginRight: 8 }} />
              <Text style={styles.chatBtnText}>Stel een vraag aan de assistent</Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    marginTop: -40,
    zIndex: 10,
  },
  logoImage: { width: 135, height: 50 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  headerIconBtn: { marginLeft: 15 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backText: { color: ADAM_BLUE, fontSize: 15, fontWeight: '600', marginLeft: 4 },
  content: { flex: 1, backgroundColor: '#FFFFFF' },
  contentContainer: { padding: 20, paddingBottom: 40 },
  heroBlock: { marginBottom: 20 },
  pageTitle: { fontSize: 28, fontWeight: '900', color: ADAM_BLACK, marginBottom: 10 },
  divider: { height: 4, backgroundColor: ADAM_RED, width: 40, borderRadius: 2 },
  contentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 8,
  },
  loadingContainer: { alignItems: 'center', paddingVertical: 60, gap: 16 },
  loadingText: { fontSize: 15, color: '#888', fontWeight: '500' },
  feedbackContainer: { alignItems: 'center', paddingVertical: 60, gap: 10 },
  feedbackTitle: { fontSize: 18, fontWeight: '800', color: ADAM_BLACK },
  feedbackText: { fontSize: 14, color: '#888', textAlign: 'center', lineHeight: 22, paddingHorizontal: 20 },
  retryBtn: { backgroundColor: ADAM_BLUE, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24, marginTop: 8 },
  retryBtnText: { color: 'white', fontWeight: '700', fontSize: 14 },
  buttonsContainer: { marginTop: 20, gap: 12 },
  officialBtn: {
    backgroundColor: ADAM_RED,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: ADAM_RED,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  officialBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  chatBtn: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: ADAM_BLUE,
  },
  chatBtnText: { color: ADAM_BLUE, fontSize: 16, fontWeight: '700' },
});