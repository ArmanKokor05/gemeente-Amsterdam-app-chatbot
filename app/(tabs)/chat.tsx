import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform, SafeAreaView, Image, Linking, Animated
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useNavigationState } from '@react-navigation/native';
import { chat } from '@/lib/mistral';
import { ragSearch } from '@/lib/rag';
import { anonymize } from '@/lib/anonymize';
import Markdown from 'react-native-markdown-display';
import InputBar from "@/app/components/InputBar";
import SettingsButton from "@/app/components/SettingsButton";
import ExplanationHeader from "@/app/components/ExplanationHeader";

const ADAM_RED = '#ec0000';
const ADAM_BLUE = '#003D7C';
const ADAM_BLACK = '#000000';
const ADAM_BG = '#F3F3F3';

type Message = {
  id: number;
  text: string;
  sender: string;
  sources?: string[];
  isError?: boolean;
  isLoading?: boolean;
  timestamp: Date;
};

const QUICK_REPLIES = [
  'Hoe vraag ik een parkeervergunning aan?',
  'Wanneer wordt mijn afval opgehaald?',
  'Hoe doe ik een melding openbare ruimte?',
  'Wat is de Stadspas en hoe vraag ik die aan?',
  'Welke werkzaamheden zijn er in mijn buurt?',
  'Hoe neem ik contact op met de gemeente?',
];

function formatTime(date: Date): string {
  return date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
}

function LoadingDots() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.delay(600),
        ])
      ).start();
    animate(dot1, 0);
    animate(dot2, 200);
    animate(dot3, 400);
  }, []);

  const dotStyle = (dot: Animated.Value) => ({
    opacity: dot,
    transform: [{ translateY: dot.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }],
  });

  return (
    <View style={styles.loadingDots}>
      <Animated.View style={[styles.dot, dotStyle(dot1)]} />
      <Animated.View style={[styles.dot, dotStyle(dot2)]} />
      <Animated.View style={[styles.dot, dotStyle(dot3)]} />
    </View>
  );
}

function Avatar({ sender }: { sender: string }) {
  return (
    <View style={[styles.avatar, sender === 'user' ? styles.userAvatar : styles.botAvatar]}>
      <MaterialIcons name={sender === 'user' ? 'person' : 'smart-toy'} size={20} color="white" />
    </View>
  );
}

function ChatBubble({ msg }: { msg: Message }) {
  const isUser = msg.sender === 'user';
  return (
    <View style={[styles.messageRow, isUser ? styles.messageRowUser : styles.messageRowBot]}>
      {!isUser && <Avatar sender="bot" />}
      <View style={styles.bubbleWrapper}>
        {!isUser && <Text style={styles.senderName}>Gemeente Amsterdam</Text>}
        <View style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.botBubble,
          msg.isError && styles.errorBubble,
        ]}>
          {msg.isLoading ? (
            <LoadingDots />
          ) : msg.isError ? (
            <View style={styles.errorContent}>
              <MaterialIcons name="error-outline" size={18} color={ADAM_RED} style={{ marginRight: 6 }} />
              <Text style={styles.errorText}>{msg.text}</Text>
            </View>
          ) : isUser ? (
            <Text style={[styles.msgText, styles.userText]}>{msg.text}</Text>
          ) : (
            <Markdown style={{
              body: { color: ADAM_BLACK, fontSize: 16, lineHeight: 22 },
              link: { color: ADAM_BLUE },
              bullet_list: { marginLeft: 10 },
              ordered_list: { marginLeft: 10 },
              strong: { fontWeight: 'bold' },
            }}>
              {msg.text}
            </Markdown>
          )}
        </View>
        <Text style={[styles.timestamp, isUser ? styles.timestampUser : styles.timestampBot]}>
          {formatTime(msg.timestamp)}
        </Text>
        {!isUser && msg.sources && msg.sources.length > 0 && (
          <View style={styles.sourcesContainer}>
            <Text style={styles.sourcesLabel}>Bronnen:</Text>
            {msg.sources.map((src, i) => (
              <Text key={i} style={styles.sourceLink} onPress={() => Linking.openURL(src)} numberOfLines={1}>
                {src}
              </Text>
            ))}
          </View>
        )}
      </View>
      {isUser && <Avatar sender="user" />}
    </View>
  );
}

export default function ChatScreen() {
  const router = useRouter();

  const routes = useNavigationState(state => state?.routes);
  const previousRoute = routes?.[routes.length - 2]?.name ?? '';

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [inputText, setInputText] = useState('');
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Welkom bij de digitale assistent van Gemeente Amsterdam. Waarmee kan ik u helpen?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);

  const handleSend = async (text: string) => {
    if (!text || text.trim().length === 0) {
      setErrorMessage('Voer eerst een vraag in voordat u verzendt.');
      return;
    }
    setErrorMessage('');
    setShowQuickReplies(false);

    // Anonimiseer de tekst voordat die wordt weergegeven of verstuurd
    const { text: safeText } = anonymize(text);

    const newMessage: Message = { id: Date.now(), text: safeText, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    const botId = Date.now() + 1;
    setMessages(prev => [...prev, {
      id: botId, text: '', sender: 'bot', isLoading: true, sources: [], timestamp: new Date()
    }]);
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 50);

    try {
      const recentMessages = messages.slice(-4)
        .map(m => `${m.sender === 'user' ? 'Gebruiker' : 'Bot'}: ${m.text}`)
        .join('\n');

      const { context, sources } = await ragSearch(safeText, recentMessages);

      let hasContent = false;
      await chat(context, safeText, (chunk) => {
        hasContent = true;
        setMessages(prev => prev.map(msg =>
          msg.id === botId
            ? { ...msg, text: msg.text + chunk, sources, isLoading: false }
            : msg
        ));
        setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 50);
      }, previousRoute);

      if (!hasContent) {
        setErrorMessage('Er is geen antwoord ontvangen. Probeer het opnieuw of bezoek amsterdam.nl.');
        setMessages(prev => prev.map(msg =>
          msg.id === botId
            ? { ...msg, text: 'Er is geen antwoord ontvangen. Probeer het opnieuw of bezoek amsterdam.nl.', isError: true, isLoading: false }
            : msg
        ));
      }
    } catch (e) {
      setErrorMessage('Er ging iets mis. Controleer uw internetverbinding en probeer het opnieuw.');
      setMessages(prev => prev.map(msg =>
        msg.id === botId
          ? { ...msg, text: 'Er ging iets mis. Controleer uw internetverbinding en probeer het opnieuw.', isError: true, isLoading: false }
          : msg
      ));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Image
          source={require('@/assets/images/amsterdam-logo.png')}
          style={styles.headerLogo}
          resizeMode="contain"
        />
          <SettingsButton onResetChat={() => {
              setMessages([{
                  id: 1,
                  text: 'Welkom bij de digitale assistent van Gemeente Amsterdam. Waarmee kan ik u helpen?',
                  sender: 'bot',
                  timestamp: new Date(),
              }]);
              setShowQuickReplies(true);
              setSuccessMessage('De chat is succesvol gereset.');
          }} />
      </View>

      <ExplanationHeader />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatArea}
          contentContainerStyle={{ padding: 15 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg) => (
            <ChatBubble key={msg.id} msg={msg} />
          ))}
          {showQuickReplies && (
            <View style={styles.quickRepliesContainer}>
              <Text style={styles.quickRepliesLabel}>Veelgestelde vragen:</Text>
              <View style={styles.quickRepliesGrid}>
                {QUICK_REPLIES.map((reply, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.quickReplyChip}
                    onPress={() => handleSend(reply)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.quickReplyText}>{reply}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
        <View style={styles.inputWrapper}>
            <InputBar
                value={inputText}
                onChangeText={(text: string) => {
                    setInputText(text);
                    setShowQuickReplies(false);
                }}
                onSend={handleSend}
                error={errorMessage}
                onErrorDismiss={() => setErrorMessage('')}
                successMessage={successMessage}
                onSuccessDismiss={() => setSuccessMessage('')}
            />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ADAM_BG },
  header: { backgroundColor: ADAM_RED, height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, borderBottomWidth: 2, borderBottomColor: '#000000' },
  headerLogo: { width: 100, height: 40, tintColor: 'white' },
  backButton: { padding: 5 },
  chatArea: { flex: 1 },
  messageRow: { flexDirection: 'row', marginBottom: 15, alignItems: 'flex-start' },
  messageRowBot: { justifyContent: 'flex-start' },
  messageRowUser: { justifyContent: 'flex-end' },
  avatar: { width: 35, height: 35, borderRadius: 17.5, justifyContent: 'center', alignItems: 'center' },
  botAvatar: { backgroundColor: ADAM_BLUE, marginRight: 10 },
  userAvatar: { backgroundColor: ADAM_RED, marginLeft: 10 },
  senderName: { fontSize: 12, fontWeight: '700', color: ADAM_BLUE, marginBottom: 4 },
  timestamp: { fontSize: 11, color: '#999', marginTop: 4 },
  timestampBot: { textAlign: 'left' },
  timestampUser: { textAlign: 'right' },
  bubbleWrapper: { maxWidth: '75%', flexShrink: 1 },
  bubble: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  botBubble: { backgroundColor: 'white', borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: ADAM_BLUE, borderBottomRightRadius: 4 },
  errorBubble: { backgroundColor: '#FFF3F3', borderWidth: 1, borderColor: '#FFCCCC' },
  msgText: { fontSize: 16, lineHeight: 22 },
  userText: { color: 'white', fontWeight: '500' },
  errorContent: { flexDirection: 'row', alignItems: 'center' },
  errorText: { color: '#cc0000', fontSize: 14, lineHeight: 20, flex: 1 },
  sourcesContainer: { marginTop: 6, paddingHorizontal: 4 },
  sourcesLabel: { fontSize: 12, color: '#666', marginBottom: 2 },
  sourceLink: { fontSize: 12, color: ADAM_BLUE, textDecorationLine: 'underline', marginBottom: 2 },
  inputWrapper: { padding: 15, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#EEEEEE' },
  quickRepliesContainer: { marginTop: 8, marginBottom: 15, marginLeft: 45 },
  quickRepliesLabel: { fontSize: 13, color: '#666', marginBottom: 8, fontWeight: '600' },
  quickRepliesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickReplyChip: { backgroundColor: 'white', borderWidth: 1.5, borderColor: ADAM_BLUE, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 4 },
  quickReplyText: { color: ADAM_BLUE, fontSize: 13, fontWeight: '600' },
  loadingDots: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, gap: 5 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ADAM_BLUE },
});