// Ecranul READ (+ DELETE): lista de motociclete din baza de date.

import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useMotorcycles } from '../data/MotorcycleStore';
import MotorcycleRow from '../components/MotorcycleRow';
import ConfirmDialog from '../components/ConfirmDialog';
import ErrorBanner from '../components/ErrorBanner';
import { colors } from '../components/theme';

export default function MotorcycleListScreen() {
  const { motorcycles, status, loadError, reload, remove, find } = useMotorcycles();
  // id-ul motocicletei pentru care e deschis dialogul (null = închis)
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  // useCallback = aceeași funcție la fiecare desenare, ca rândurile
  // (memo) să nu se redeseneze degeaba.
  const openEdit = useCallback((id) => router.push(`/edit/${id}`), []);
  const askDelete = useCallback((id) => setPendingDeleteId(id), []);
  const renderItem = useCallback(
    ({ item }) => <MotorcycleRow motorcycle={item} onPress={openEdit} onDeletePress={askDelete} />,
    [openEdit, askDelete],
  );

  async function confirmDelete(id) {
    setPendingDeleteId(null);
    setDeleteError(null);
    try {
      await remove(id); // trimitem DOAR id-ul
    } catch (error) {
      setDeleteError(error.message); // eroarea e deja logată în store
    }
  }

  // Cât se citește din baza de date
  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.muted}>Loading motorcycles…</Text>
      </View>
    );
  }

  // Citirea a eșuat: arătăm eroarea și butonul Retry
  if (status === 'error') {
    return (
      <View style={[styles.center, styles.padded]}>
        <ErrorBanner
          message={`Could not load the motorcycles: ${loadError}`}
          actionText="Retry"
          onAction={reload}
        />
      </View>
    );
  }

  const pending = pendingDeleteId !== null ? find(pendingDeleteId) : null;

  return (
    <View style={styles.container}>
      {deleteError ? (
        <View style={styles.padded}>
          <ErrorBanner message={deleteError} actionText="OK" onAction={() => setDeleteError(null)} />
        </View>
      ) : null}

      <FlatList
        data={motorcycles}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={motorcycles.length === 0 && styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.empty}>No motorcycles yet. Tap + to add one.</Text>
        }
      />

      <Pressable
        onPress={() => router.push('/add')}
        accessibilityLabel="Add motorcycle"
        style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      {pending && (
        <ConfirmDialog
          visible
          title="Delete motorcycle?"
          message={`${pending.model} will be removed from the fleet.`}
          confirmText="Delete"
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={() => confirmDelete(pending.id)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  padded: { padding: 16, alignSelf: 'stretch' },
  muted: { color: colors.muted },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  empty: { textAlign: 'center', color: colors.muted, fontSize: 15 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 32,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  pressed: { opacity: 0.85 },
  fabText: { color: '#FFFFFF', fontSize: 32, lineHeight: 34, fontWeight: '400' },
});
