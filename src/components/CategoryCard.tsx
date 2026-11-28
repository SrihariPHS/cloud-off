import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { CATEGORIES } from '../domain/catalog';
import { categoryProgressLabel, type ProgressSummary } from '../domain/status';
import type { CategoryId } from '../domain/types';
import { colors, radius, spacing, typography } from '../theme';
import { PressableScale } from './PressableScale';

interface CategoryCardProps {
  readonly category: CategoryId;
  readonly summary: ProgressSummary;
  readonly onPress: () => void;
}

export function CategoryCard({ category, summary, onPress }: CategoryCardProps) {
  const definition = CATEGORIES[category];

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${definition.title}. ${categoryProgressLabel(summary)}`}
      onPress={onPress}
      style={styles.card}
      scale={0.985}
    >
      <View style={styles.iconContainer}>
        <Feather name={definition.icon} size={21} color={colors.text} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{definition.title}</Text>
        <Text style={styles.description}>{definition.description}</Text>
        <Text style={styles.progress}>{categoryProgressLabel(summary)}</Text>
      </View>
      <Feather name="chevron-right" size={20} color={colors.muted} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  textContainer: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 20,
  },
  progress: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
