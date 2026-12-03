// Căsuța roșie în care arătăm utilizatorului o eroare de la baza de date.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

export default function ErrorBanner({ message, actionText, onAction }) {
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Text style={styles.text}>{message}</Text>
      {onAction ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{actionText}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FDECEA',
    borderColor: colors.error,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  text: { flex: 1, color: colors.error, fontSize: 14 },
  action: { color: colors.error, fontWeight: '700', fontSize: 14 },
});
