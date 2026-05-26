import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function MicButton() {
  return (
    <TouchableOpacity
      style={[styles.micBtn]}
      activeOpacity={0.7}
    >
      <Ionicons
        name="mic"
        size={44}
        color="#ec0000"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  micBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});

export default MicButton;
