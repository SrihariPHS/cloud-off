import { StyleSheet, Text, View } from 'react-native';
import { CATEGORIES, isCategoryId } from '../domain/catalog';
import type { ProgressState } from '../domain/progress';
import {
  categoryProgressLabel,
  summarizeCategory,
  summarizeServices,
} from '../domain/status';
import type { ServiceDefinition } from '../domain/types';
import { colors, radius, spacing, typography } from '../theme';
import { PrimaryButton } from './PrimaryButton';
import { SafetyNote } from './SafetyNote';
import { SecondaryButton } from './SecondaryButton';

interface FlowSummaryProps {
  readonly services: readonly ServiceDefinition[];
  readonly progress: ProgressState;
  readonly onHome: () => void;
  readonly onReview: () => void;
}

export function FlowSummary({
  services,
  progress,
  onHome,
  onReview,
}: FlowSummaryProps) {
  const summary = summarizeServices(services, progress);
  const remaining = summary.total - summary.off;
  const categoryIds = Object.keys(CATEGORIES).filter(isCategoryId);

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>CHECKLIST COMPLETE</Text>
        <Text style={styles.title} accessibilityRole="header">
          {remaining === 0 ? 'Your checklist is complete.' : 'You’re done for now.'}
        </Text>
        <Text style={styles.summary}>
          {summary.off} of {summary.total} controls are marked off. {remaining} still
          need attention.
        </Text>
      </View>

      <View style={styles.counts}>
        <Count label="OFF" value={summary.off} />
        <Count label="ON" value={summary.on} />
        <Count label="TO CHECK" value={summary.notChecked + summary.manualRequired} />
      </View>

      <View style={styles.categories}>
        {categoryIds.map((categoryId) => {
          const categorySummary = summarizeCategory(categoryId, services, progress);
          if (categorySummary.total === 0) {
            return null;
          }

          return (
            <View key={categoryId} style={styles.categoryRow}>
              <Text style={styles.categoryTitle}>{CATEGORIES[categoryId].title}</Text>
              <Text style={styles.categoryStatus}>
                {categoryProgressLabel(categorySummary)}
              </Text>
            </View>
          );
        })}
      </View>

      <SafetyNote>
        Nothing was deleted from the cloud. OFF · YOU CONFIRMED means you checked
        the setting yourself; it is not independent OS verification.
      </SafetyNote>

      <View style={styles.actions}>
        {remaining > 0 ? (
          <PrimaryButton label="REVIEW REMAINING" onPress={onReview} />
        ) : null}
        <SecondaryButton label="BACK TO HOME" onPress={onHome} />
      </View>
    </View>
  );
}

function Count({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.count}>
      <Text style={styles.countValue}>{value}</Text>
      <Text style={styles.countLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xxl,
    paddingBottom: spacing.huge,
  },
  heading: {
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  summary: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
  counts: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  count: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingVertical: spacing.xl,
  },
  countValue: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
  },
  countLabel: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  categories: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  categoryTitle: {
    flex: 1,
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '600',
  },
  categoryStatus: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  actions: {
    gap: spacing.md,
  },
});
