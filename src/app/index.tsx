import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { CategoryCard } from '../components/CategoryCard';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProgressBar } from '../components/ProgressBar';
import { SafetyNote } from '../components/SafetyNote';
import { Screen } from '../components/Screen';
import { TextButton } from '../components/TextButton';
import { CATEGORIES, isCategoryId } from '../domain/catalog';
import { summarizeCategory } from '../domain/status';
import { deviceLabel } from '../lib/device';
import { useCloudOff } from '../state/CloudOffProvider';
import { colors, radius, spacing, typography } from '../theme';

export default function HomeScreen() {
  const { ready, device, services, progress, summary } = useCloudOff();
  const categoryIds = Object.keys(CATEGORIES).filter(isCategoryId);

  if (!ready) {
    return (
      <Screen>
        <Header title="CLOUD OFF" />
        <View style={styles.loading}>
          <Text style={styles.loadingText}>Checking this device…</Text>
        </View>
      </Screen>
    );
  }

  if (!device) {
    return (
      <Screen>
        <Header title="CLOUD OFF" />
        <View style={styles.loading}>
          <Text style={styles.title}>iPhone and Android only.</Text>
          <Text style={styles.body}>
            CLOUD OFF needs a mobile operating system to guide cloud settings.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        title="CLOUD OFF"
        rightLabel="PRIVACY"
        onRightPress={() => router.push('/privacy')}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.device}>{deviceLabel(device)}</Text>
          <View style={styles.cloudMark}>
            <Feather name="cloud-off" size={42} color={colors.text} />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            Your data.{'\n'}Your device.
          </Text>
          <Text style={styles.subtitle}>Keep your data on your device.</Text>
        </View>

        <PrimaryButton
          label="TURN OFF CLOUD"
          onPress={() => router.push('/flow')}
          accessibilityHint="Opens the safety warning and guided checklist. It does not delete cloud data."
        />
        <Text style={styles.buttonNote}>
          One guided process. No accounts. No cloud data deleted.
        </Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>
              {summary.off} of {summary.total} off
            </Text>
            <Text style={styles.summaryMeta}>
              {summary.on} on · {summary.notChecked + summary.manualRequired} to check
            </Text>
          </View>
          <ProgressBar
            value={summary.total === 0 ? 0 : summary.off / summary.total}
            label={`${summary.off} of ${summary.total} cloud controls off`}
          />
          <Text style={styles.summaryNote}>
            Open any control to see whether OFF is OS-verified or confirmed by you.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your cloud settings</Text>
          <Text style={styles.sectionMeta}>{services.length} relevant controls</Text>
        </View>

        <View style={styles.categories}>
          {categoryIds.map((categoryId) => (
            <CategoryCard
              key={categoryId}
              category={categoryId}
              summary={summarizeCategory(categoryId, services, progress)}
              onPress={() =>
                router.push({
                  pathname: '/category/[category]',
                  params: { category: categoryId },
                })
              }
            />
          ))}
        </View>

        <SafetyNote>
          Before turning off a backup, make sure you have another way to restore
          your phone. Existing cloud copies stay in the cloud.
        </SafetyNote>

        <TextButton
          label="PRIVACY & LIMITS"
          onPress={() => router.push('/privacy')}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.huge,
    gap: spacing.xl,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    gap: spacing.lg,
  },
  loadingText: {
    color: colors.muted,
    fontSize: typography.body,
  },
  hero: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxl,
  },
  device: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  cloudMark: {
    width: 92,
    height: 92,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: typography.display,
    lineHeight: 44,
    fontWeight: '700',
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.muted,
    fontSize: typography.body,
    textAlign: 'center',
  },
  body: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
    textAlign: 'center',
  },
  buttonNote: {
    color: colors.muted,
    fontSize: typography.caption,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: -spacing.md,
  },
  summaryCard: {
    gap: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  summaryMeta: {
    color: colors.muted,
    fontSize: typography.caption,
    textAlign: 'right',
  },
  summaryNote: {
    color: colors.muted,
    fontSize: typography.caption,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  sectionMeta: {
    color: colors.muted,
    fontSize: typography.caption,
  },
  categories: {
    gap: spacing.md,
    marginTop: -spacing.sm,
  },
});
