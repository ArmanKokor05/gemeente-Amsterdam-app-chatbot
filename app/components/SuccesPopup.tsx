import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

function SuccessPopup(props: any) {
    useEffect(() => {
        if (!props.visible) return;
        const timer = setTimeout(props.onDismiss, 10000);
        return () => clearTimeout(timer);
    }, [props.onDismiss, props.visible]);

    if (!props.visible) return null;

    return (
        <View style={styles.popup}>
            <MaterialIcons name="check-circle-outline" size={20} style={styles.icon} />
            <Text style={styles.text}>{props.message}</Text>
            <TouchableOpacity onPress={props.onDismiss} activeOpacity={0.7}>
                <MaterialIcons name="close" size={40} color="#F3F3F3" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    popup: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#00893c',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginBottom: 8,
    },
    icon: {
        marginRight: 8,
        color: '#F3F3F3',
    },
    text: {
        color: '#F3F3F3',
        fontSize: 16,
        lineHeight: 20,
        flex: 1,
    },
});

export default SuccessPopup;