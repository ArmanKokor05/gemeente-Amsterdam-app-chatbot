import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

const ADAM_RED = '#ec0000';
const ADAM_BLUE = '#003D7C'; 
const ADAM_BLACK = '#000000'; 

export default function HomeScreen() {
  const router = useRouter();
  const { session } = useAuth();
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [showAutoPopup, setShowAutoPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAutoPopup(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const renderMenuItem = (imageSource: any, title: string, isAfval = false, onPress?: () => void) => (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={onPress}>
      <View style={[styles.iconWrapper, isAfval && { alignItems: 'flex-start', paddingLeft: 5 }]}>
        <Image source={imageSource} style={styles.menuIconImage} resizeMode="contain" />
      </View>
      <Text style={styles.menuText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

        {/* HEADER AREA */}
        <View style={styles.header}>
          <Image 
            source={require('@/assets/images/amsterdam-logo.png')} 
            style={styles.logoImage}
            resizeMode="contain"
          />
          <View style={styles.headerIcons}>
            <View style={styles.helpIconWrapper}>
              {isHeaderHovered && Platform.OS === 'web' && (
                <View style={styles.headerTooltip}>
                  <Text style={styles.tooltipText}>Hulp nodig?</Text>
                  <View style={styles.tooltipArrowUp} />
                </View>
              )}
              <TouchableOpacity 
                style={styles.headerIconBtn} 
                onPress={() => router.push('/chat')}
                // @ts-ignore
                onMouseEnter={() => setIsHeaderHovered(true)}
                onMouseLeave={() => setIsHeaderHovered(false)}
              >
                <MaterialIcons name="help-outline" size={32} color={ADAM_BLUE} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.headerIconBtn}>
              <MaterialIcons name="notifications" size={32} color={ADAM_BLUE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconBtn} onPress={() => router.push('/login')}>
              <MaterialIcons name="person" size={32} color={session ? ADAM_RED : ADAM_BLUE} />
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {renderMenuItem(require('@/assets/images/icon-parkeren.png'), "Aanmelden Parkeren", false, () => router.push('/parkeren'))}
            {renderMenuItem(require('@/assets/images/icon-afval.png'), "Afvalwijzer", true, () => router.push('/afvalwijzer'))}
            {renderMenuItem(require('@/assets/images/icon-werkzaamheden.png'), "Werkzaamheden", false, () => router.push('/werkzaamheden'))}
            {renderMenuItem(require('@/assets/images/icon-melding.png'), "Melding doen", false, () => router.push('/melding'))}
            {renderMenuItem(require('@/assets/images/icon-stadspas.png'), "Stadspas", false, () => router.push('/stadspas'))}
            {renderMenuItem(require('@/assets/images/icon-locatie.png'), "Handig in de stad", false, () => router.push('/handig'))}
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/stookwijzer')}>
              <View style={styles.iconWrapper}>
                <MaterialCommunityIcons name="fire" size={42} color={ADAM_BLACK} />
              </View>
              <Text style={styles.menuText}>Stookwijzer</Text>
            </TouchableOpacity>
            {renderMenuItem(require('@/assets/images/icon-contact.png'), "Contact", false, () => router.push('/contact'))}
            {renderMenuItem(require('@/assets/images/icon-zoeken.png'), "Veel gezocht", false, () => router.push('/veelgezocht'))}
          </View>
        </ScrollView>
        {/* AUTOMATISCHE POPUP MELDING (Na 5 seconden) */}
        {showAutoPopup && (
          <View style={styles.autoPopupContainer}>
            <TouchableOpacity 
              style={styles.autoPopup} 
              onPress={() => router.push('/chat')}
              activeOpacity={0.9}
            >
              <Text style={styles.autoPopupText}>Hulp nodig? Klik hier voor uw vragen.</Text>
              <TouchableOpacity onPress={() => setShowAutoPopup(false)} style={styles.closePopup}>
                <MaterialIcons name="close" size={16} color="white" />
              </TouchableOpacity>
              <View style={styles.tooltipArrowDown} />
            </TouchableOpacity>
          </View>
        )}
        {/* GROTE HELP-KNOP RECHTSONDER */}
        <TouchableOpacity 
          style={styles.helpIconOnly} 
          activeOpacity={0.5}
          onPress={() => router.push('/chat')}
        >
          <MaterialIcons name="help-outline" size={60} color={ADAM_BLUE} />
        </TouchableOpacity>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  safeArea: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 15, 
    paddingVertical: -10, 
    marginTop: -30,        
    zIndex: 10 
  },
  logoImage: { width: 135, height: 50 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  headerIconBtn: { marginLeft: 15 },
  helpIconWrapper: { position: 'relative' },
  content: { flex: 1 },
  listContainer: { paddingHorizontal: 15, marginTop: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20 },
  iconWrapper: { width: 60, marginRight: 15, alignItems: 'center', justifyContent: 'center' },
  menuIconImage: { width: 40, height: 40 },
  menuText: { fontSize: 18, color: '#000000', fontWeight: '800' },
  helpIconOnly: {
    position: 'absolute',
    bottom: 0, 
    right: 15,
    padding: 10,
    backgroundColor: 'transparent',
    zIndex: 5,
  },
  autoPopupContainer: {
    position: 'absolute',
    bottom: 85,
    right: 20,
    zIndex: 20,
  },
  autoPopup: {
    backgroundColor: ADAM_BLUE,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    width: 200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  autoPopupText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
    marginRight: 15,
  },
  closePopup: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
  tooltipArrowDown: {
    position: 'absolute',
    bottom: -8,
    right: 25,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: ADAM_BLUE,
  },
  headerTooltip: { position: 'absolute', top: 45, right: 0, backgroundColor: ADAM_BLUE, padding: 8, borderRadius: 8, width: 100, zIndex: 1000 },
  tooltipText: { color: 'white', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  tooltipArrowUp: { position: 'absolute', top: -6, right: 10, width: 0, height: 0, borderLeftWidth: 6, borderRightWidth: 6, borderBottomWidth: 6, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: ADAM_BLUE },
});