import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import MicButton from './MicButton';
import SendButton from './SendButton';
import ErrorPopup from '@/app/components/ErrorPopup';
import SuccessPopup from "@/app/components/SuccesPopup";

function InputBar(props: any) {
    const [sent, setSent] = useState(false);

    const handleSend = () => {
        if (!props.value || props.value.trim() === '') {
            props.onSend(props.value);
            return;
        }
        props.onSend(props.value);
        setSent(true);
    };

    useEffect(() => {
        if (!sent) return;
        const timer = setTimeout(() => setSent(false), 1500);
        return () => clearTimeout(timer);
    }, [sent]);

    return (
        <View>
            <ErrorPopup
                visible={props.error !== ''}
                message={props.error}
                onDismiss={props.onErrorDismiss}
            />
            <SuccessPopup
                visible={props.successMessage  !== ''}
                message={props.successMessage}
                onDismiss={props.onSuccessDismiss}
            />

            <View style={styles.row}>
                <MicButton />

                <View style={styles.inputBar}>
                    <TextInput
                        style={styles.input}
                        value={props.value}
                        onChangeText={props.onChangeText}
                        onSubmitEditing={() => props.onSend(props.value)}
                        placeholder="Type of spreek uw vraag..."
                        placeholderTextColor="#666"
                    />
                    <SendButton onPress={handleSend} sent={sent} disabled={props.disabled} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    inputBar: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#F3F3F3',
        borderRadius: 30,
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: Platform.OS === 'ios' ? 5 : 2
    },

    input: {
        flex: 1,
        paddingHorizontal: 12,
        height: 45,
        fontSize: 16,
        color: '#000000'
    },
});

export default InputBar;
