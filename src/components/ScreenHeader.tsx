import { StyleSheet, Text, View } from 'react-native';

import { spacing, typography } from '../constants/theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      {subtitle ? <Text style={typography.caption}>{subtitle}</Text> : null}
      <Text style={typography.title} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs, marginBottom: spacing.sm },
});
