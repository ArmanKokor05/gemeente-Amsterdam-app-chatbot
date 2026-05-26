import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ConfirmModal from './ConfirmModal';


function SettingsButton(props: any) {
    const [menuVisible, setMenuVisible] = useState(false);
    const [confirmVisible, setConfirmVisible] = useState(false);

    const handleResetPress = () => {
        setMenuVisible(false);
        setConfirmVisible(true);
    };

    const handleConfirmReset = () => {
        props.onResetChat();
        setConfirmVisible(false);
    };

    return (
        <View>
            <TouchableOpacity
                style={styles.settingsBtn}
                onPress={() => setMenuVisible(true)}
                activeOpacity={0.7}
            >
                <MaterialIcons name="settings" size={44} color="white" />
            </TouchableOpacity>

            <Modal
                visible={menuVisible}
                transparent
                animationType="none"
                onRequestClose={() => setMenuVisible(false)}
            >
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={() => setMenuVisible(false)}
                >
                    <View
                        style={styles.menu}
                        onStartShouldSetResponder={() => true}
                    >
                        <View style={styles.menuHeader}>
                            <Text style={styles.menuTitle}>Instellingen</Text>
                        </View>

                        <TouchableOpacity style={styles.option} onPress={handleResetPress} activeOpacity={0.7}>
                            <MaterialIcons name="refresh" size={20} color="#ec0000" />
                            <Text style={styles.optionText}>Chat resetten</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            <ConfirmModal
                visible={confirmVisible}
                message="Weet u zeker dat u de chat wilt resetten?"
                confirmText="Reset chat"
                cancel="Annuleren"
                onConfirm={handleConfirmReset}
                onCancel={() => setConfirmVisible(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    settingsBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    backdrop: {
        flex: 1,
    },
    menu: {
        position: 'absolute',
        top: 40,
        right: 15,
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        minWidth: 220,
        elevation: 6,
        borderWidth: 3,
        borderColor: '#202020',
    },
    menuHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#202020',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    },
    optionText: {
        fontSize: 16,
        color: '#202020',
    },
});

export default SettingsButton;