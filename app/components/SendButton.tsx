import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function SendButton(props: any) {
    return (
        <TouchableOpacity
            onPress={props.onPress}
            disabled={props.disabled || props.sent}
            style={[styles.sendBtn, props.sent && styles.sendBtnSent, props.disabled && !props.sent && styles.sendBtnDisabled]}
            activeOpacity={0.7}
        >
            <Ionicons name={props.sent ? 'checkmark' : 'send'} size={22} color="white" />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    sendBtn: {
        backgroundColor: '#ec0000',
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendBtnSent: {
        backgroundColor: '#00893c',
    },
    sendBtnDisabled: {
        opacity: 0.4,
    },
});

export default SendButton;
