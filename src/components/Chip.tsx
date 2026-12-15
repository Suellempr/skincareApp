import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../constants/colors';
import { radius, spacing } from '../constants/theme';

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.beige,
  },
  selected: { backgroundColor: colors.brown, borderColor: colors.brown },
  label: { color: colors.text, fontSize: 14 },
  selectedLabel: { color: colors.white },
});
