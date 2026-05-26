import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import HelpModal from './HelpModal';

function ExplanationHeader() {
    const [helpVisible, setHelpVisible] = useState(false);

    return (
        <View style={styles.header}>
            <View style={styles.titleRow}>
                <Text style={styles.title}>Digitale assistent</Text>
                <MaterialIcons name="smart-toy" size={50} color="#ec0000" />
            </View>

            <TouchableOpacity onPress={() => setHelpVisible(true)} style={styles.helpBtn} activeOpacity={0.7}>
                <MaterialIcons name="help-outline" size={44} color="#ec0000" />
                <Text style={styles.helpLabel}>Uitleg</Text>
            </TouchableOpacity>

            <HelpModal visible={helpVisible} onClose={() => setHelpVisible(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'rgba(0, 0, 0, 0);',
        borderBottomWidth: 1,
        borderBottomColor: '#202020',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    title: {
        fontSize: 30,
        fontWeight: '600',
        color: '#202020',
    },
    helpBtn: {
        alignItems: 'center',
    },
    helpLabel: {
        fontSize: 16,
        color: '#202020',
        fontWeight: '500',
    },
});

export default ExplanationHeader;