// Ecranul UPDATE: primește DOAR id-ul în adresă (/edit/3),
// pornește cu câmpurile completate și modifică ACELAȘI rând din baza de date.

import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useMotorcycles } from '../../data/MotorcycleStore';
import { formFromMotorcycle, formToMotorcycle, isValid, validateForm } from '../../model/motorcycleForm';
import FormScreen from '../../components/FormScreen';
import MotorcycleFormFields from '../../components/MotorcycleFormFields';
import { colors } from '../../components/theme';

export default function EditMotorcycleScreen() {
  const { id } = useLocalSearchParams(); // "3" (text din adresă)
  const motorcycleId = Number(id);
  const { find, update } = useMotorcycles();
  const original = find(motorcycleId);

  // Formularul pornește completat cu valorile existente.
  const [form, setForm] = useState(() => (original ? formFromMotorcycle(original) : null));
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState(null);
  const [saving, setSaving] = useState(false);

  if (!original || !form) {
    return <Text style={styles.missing}>Motorcycle not found.</Text>;
  }

  async function save() {
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (!isValid(newErrors)) return;

    setSaving(true);
    setSaveError(null);
    try {
      await update(formToMotorcycle(form, motorcycleId)); // același id -> UPDATE pe același rând
      router.back();
    } catch (error) {
      setSaveError(error.message);
      setSaving(false);
    }
  }

  return (
    <FormScreen buttonText="Save" onSave={save} saving={saving} error={saveError}>
      <MotorcycleFormFields form={form} errors={errors} onChange={setForm} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  missing: { padding: 24, textAlign: 'center', color: colors.muted },
});
