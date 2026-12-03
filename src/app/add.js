// Ecranul CREATE: formular gol, validare și erori de salvare în același ecran.

import { useState } from 'react';
import { router } from 'expo-router';
import { useMotorcycles } from '../data/MotorcycleStore';
import { emptyForm, formToMotorcycle, isValid, validateForm } from '../model/motorcycleForm';
import FormScreen from '../components/FormScreen';
import MotorcycleFormFields from '../components/MotorcycleFormFields';

export default function AddMotorcycleScreen() {
  const { add } = useMotorcycles();
  const [form, setForm] = useState(emptyForm); // formular gol
  const [errors, setErrors] = useState({}); // erori de validare
  const [saveError, setSaveError] = useState(null); // eroare de la baza de date
  const [saving, setSaving] = useState(false);

  async function save() {
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (!isValid(newErrors)) return; // erorile apar în ecran, nu salvăm

    setSaving(true);
    setSaveError(null);
    try {
      await add(formToMotorcycle(form, null)); // id-ul îl dă baza de date
      router.back(); // înapoi la listă
    } catch (error) {
      setSaveError(error.message); // rămânem pe ecran și arătăm eroarea
      setSaving(false);
    }
  }

  return (
    <FormScreen buttonText="Add" onSave={save} saving={saving} error={saveError}>
      <MotorcycleFormFields form={form} errors={errors} onChange={setForm} />
    </FormScreen>
  );
}
