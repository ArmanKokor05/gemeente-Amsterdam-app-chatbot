import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function ConfirmModal(props: any) {
    return (
        <Modal
            visible={props.visible}
            transparent
            animationType="fade"
            onRequestClose={props.onCancel}
        >
            <View style={styles.backdrop}>
                <View style={styles.modal}>
                    <Text style={styles.message}>{props.message}</Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.cancelBtn} onPress={props.onCancel} activeOpacity={0.7}>
                            <Text style={styles.cancelText}>{props.cancel}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.confirmBtn} onPress={props.onConfirm} activeOpacity={0.7}>
                            <Text style={styles.confirmText}>{props.confirmText}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    modal: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 24,
        width: '100%',
    },
    message: {
        fontSize: 16,
        color: '#202020',
        lineHeight: 24,
        marginBottom: 24,
    },
    buttons: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelBtn: {
        flex: 1,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F3F3',
    },
    cancelText: {
        fontSize: 16,
        color: '#202020',
    },
    confirmBtn: {
        flex: 1,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ec0000',
    },
    confirmText: {
        fontSize: 16,
        color: 'white',
        fontWeight: '700',
    },
});

export default ConfirmModal;