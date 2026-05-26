import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {Ionicons, MaterialIcons} from '@expo/vector-icons';

function HelpModal(props: any) {
    return (
        <Modal
            visible={props.visible}
            transparent={true}
            onRequestClose={props.onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Uitleg</Text>
                        <TouchableOpacity onPress={props.onClose} style={styles.closeBtn}>
                            <Ionicons name="close" size={44} color="#202020" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.content}>
                        <View style={styles.section}>
                            <Ionicons name="chatbubble-ellipses-outline" size={25} color="#ec0000" />
                            <View style={styles.sectionText}>
                                <Text style={styles.sectionTitle}>Stel een vraag</Text>
                                <Text style={styles.sectionBody}>
                                    Typ uw vraag in het tekstveld onderaan en druk op de verstuurknop.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Ionicons name="mic-outline" size={25} color="#ec0000" />
                            <View style={styles.sectionText}>
                                <Text style={styles.sectionTitle}>Spraak invoer</Text>
                                <Text style={styles.sectionBody}>
                                    Gebruik de microfoonknop om uw vraag in te spreken.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.section}>
                            <MaterialIcons name="smart-toy" size={25} color="#ec0000" />
                            <View style={styles.sectionText}>
                                <Text style={styles.sectionTitle}>Digitale Assistent</Text>
                                <Text style={styles.sectionBody}>
                                    De assistent beantwoordt uw vragen en helpt u verder op weg.
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 20,
        paddingBottom: 32,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#202020',
    },
    modalTitle: {
        fontSize: 25,
        fontWeight: '600',
        color: '#202020',
    },
    closeBtn: {
        padding: 4,
    },
    content: {
        marginVertical: 16,
    },
    section: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginBottom: 24,
    },
    sectionText: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#202020',
        marginBottom: 4,
    },
    sectionBody: {
        fontSize: 16,
        color: '#202020',
        lineHeight: 20,
    },
});

export default HelpModal;