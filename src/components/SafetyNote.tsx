import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export function SafetyNote({ children }: { children: string }) {
  return (
    <View style={styles.container}>
      <Feather name="info" size={18} color={colors.text} />
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
    padding: spacing.lg,
  },
  text: {
    flex: 1,
    color: colors.text,
    fontSize: typography.small,
    lineHeight: 21,
  },
});
