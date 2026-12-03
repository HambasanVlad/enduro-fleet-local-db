// Scheletul comun pentru ecranele Add și Edit: conținut derulabil,
// care urcă deasupra tastaturii, mesajul de eroare la salvare (dacă
// baza de date a refuzat) și butonul mare de jos (Add / Save).

import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text,
} from 'react-native';
import ErrorBanner from './ErrorBanner';
import { colors } from './theme';

export default function FormScreen({ buttonText, onSave, saving, error, children }) {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
        {error ? <ErrorBanner message={error} /> : null}
        <Pressable
          onPress={onSave}
          disabled={saving}
          style={({ pressed }) => [styles.button, (pressed || saving) && styles.pressed]}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>{buttonText}</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 20 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});
