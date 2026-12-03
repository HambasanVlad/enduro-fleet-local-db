// Cele 6 căsuțe, comune pentru Add și Edit. Fiecare are etichetă
// vizibilă și, dacă e cazul, mesajul de eroare roșu dedesubt.

import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './theme';

export default function MotorcycleFormFields({ form, errors, onChange }) {
  // Copiază formularul și schimbă un singur câmp.
  const set = (field) => (text) => onChange({ ...form, [field]: text });

  return (
    <View style={styles.container}>
      <FormField label="Model" value={form.model} error={errors.model}
        placeholder="e.g. KTM 300 EXC" onChangeText={set('model')} />
      <FormField label="VIN number" value={form.vin} error={errors.vin}
        placeholder="17 characters" autoCapitalize="characters" autoCorrect={false}
        onChangeText={set('vin')} />
      <FormField label="Engine hours (total)" value={form.engineHours} error={errors.engineHours}
        placeholder="e.g. 145.5" keyboardType="decimal-pad" onChangeText={set('engineHours')} />
      <FormField label="Hours since last oil change" value={form.oilHours} error={errors.oilHours}
        placeholder="e.g. 4" keyboardType="decimal-pad" onChangeText={set('oilHours')} />
      <FormField label="Hours since last piston change" value={form.pistonHours}
        error={errors.pistonHours} placeholder="e.g. 32" keyboardType="decimal-pad"
        onChangeText={set('pistonHours')} />
      <FormField label="Issues" value={form.issues} placeholder="Known problems (optional)"
        multiline onChangeText={set('issues')} />
    </View>
  );
}

function FormField({ label, error, multiline, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        multiline={multiline}
        accessibilityLabel={label}
        placeholderTextColor="#A0A0A5"
        style={[styles.input, multiline && styles.multiline, error && styles.inputError]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 14 },
  field: { gap: 4 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  inputError: { borderColor: colors.error },
  error: { fontSize: 13, color: colors.error },
});
