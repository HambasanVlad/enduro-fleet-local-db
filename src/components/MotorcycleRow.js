// Un rând din listă. React.memo = rândul se redesenează DOAR dacă
// motocicleta lui s-a schimbat (celelalte rânduri rămân neatinse).

import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { hasIssues, needsOilChange, needsPistonChange } from '../model/motorcycle';
import { colors } from './theme';

function MotorcycleRow({ motorcycle, onPress, onDeletePress }) {
  return (
    <Pressable
      onPress={() => onPress(motorcycle.id)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.info}>
        <Text style={styles.model}>{motorcycle.model}</Text>
        <Text style={styles.small}>VIN {motorcycle.vinNumber}</Text>
        <Text style={styles.small}>
          Engine: {motorcycle.engineHours} h · Oil: {motorcycle.oilHours} h · Piston:{' '}
          {motorcycle.pistonHours} h
        </Text>
        <View style={styles.badges}>
          {needsOilChange(motorcycle) && <Badge text="Oil due" color={colors.warning} />}
          {needsPistonChange(motorcycle) && <Badge text="Piston due" color={colors.warning} />}
          {hasIssues(motorcycle) && <Badge text="Issues" color={colors.error} />}
        </View>
      </View>

      <Pressable
        onPress={() => onDeletePress(motorcycle.id)}
        accessibilityLabel={`Delete ${motorcycle.model}`}
        hitSlop={10}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </Pressable>
  );
}

function Badge({ text, color }) {
  return (
    <View style={[styles.badge, { backgroundColor: color + '2E' }]}>
      <Text style={[styles.badgeText, { color }]}>{text}</Text>
    </View>
  );
}

export default memo(MotorcycleRow);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  pressed: { backgroundColor: '#EFEFF2' },
  info: { flex: 1, gap: 2 },
  model: { fontSize: 17, fontWeight: '600', color: colors.text },
  small: { fontSize: 13, color: colors.muted },
  badges: { flexDirection: 'row', gap: 6, marginTop: 4 },
  badge: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  deleteButton: { paddingHorizontal: 8, paddingVertical: 6 },
  deleteText: { color: colors.error, fontWeight: '600' },
});
