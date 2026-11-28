import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { SecondaryButton } from '../components/SecondaryButton';
import { useCloudOff } from '../state/CloudOffProvider';
import { colors, radius, spacing, typography } from '../theme';

export default function PrivacyScreen() {
  const { resetAll, storageError } = useCloudOff();
  const [error, setError] = useState<string | null>(null);

  function confirmReset() {
    Alert.alert(
      'Reset local checklist?',
      'This clears confirmations stored by CLOUD OFF. It does not change any phone or cloud setting.',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'RESET',
          style: 'destructive',
          onPress: () => {
            void resetAll().catch(() => {
              setError('The local checklist could not be reset. Try again.');
            });
          },
        },
      ],
    );
  }

  return (
    <Screen>
      <Header title="CLOUD OFF" showBack />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">
            Private by design.
          </Text>
          <Text style={styles.subtitle}>
            CLOUD OFF is a local checklist and settings guide. It is not a cloud service.
          </Text>
        </View>

        <View style={styles.card}>
          <PrivacyRow
            icon="user-x"
            title="No account"
            body="No registration, sign-in or profile."
          />
          <PrivacyRow
            icon="bar-chart-2"
            title="No analytics"
            body="No tracking, telemetry or advertising."
          />
          <PrivacyRow
            icon="lock"
            title="No personal-data access"
            body="No access to your photos, contacts, files or messages."
          />
          <PrivacyRow
            icon="hard-drive"
            title="Local storage only"
            body="Checklist progress stays in this app’s on-device storage."
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Android permissions</Text>
          <Text style={styles.body}>
            The only custom permissions are READ_SYNC_SETTINGS and WRITE_SYNC_SETTINGS,
            used to read, change and verify Android’s master auto-sync setting. The
            Expo/React Native runtime also declares INTERNET, and the app declares
            package-visibility queries for known checklist apps. CLOUD OFF’s own code
            makes no network requests, and remote updates are disabled.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What OFF means</Text>
          <Text style={styles.body}>
            OFF · VERIFIED means the operating system returned the actual setting. OFF ·
            YOU CONFIRMED means you checked the setting yourself; CLOUD OFF cannot
            independently verify another app’s private settings.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What CLOUD OFF never does</Text>
          <Text style={styles.body}>
            It never deletes cloud data, removes cloud backups, signs you out of accounts,
            or uses accessibility automation to tap through another app.
          </Text>
        </View>

        {storageError || error ? (
          <Text style={styles.error}>
            {error ?? 'Progress could not be saved locally. It will remain available until this app closes.'}
          </Text>
        ) : null}

        <SecondaryButton label="RESET LOCAL CHECKLIST" onPress={confirmReset} />
        <Text style={styles.version}>CLOUD OFF · Version 1.0.0</Text>
      </ScrollView>
    </Screen>
  );
}

function PrivacyRow({
  icon,
  title,
  body,
}: {
  icon: 'user-x' | 'bar-chart-2' | 'lock' | 'hard-drive';
  title: string;
  body: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.icon}>
        <Feather name={icon} size={19} color={colors.text} />
      </View>
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowBody}>{body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.huge,
    gap: spacing.xxl,
  },
  heading: {
    gap: spacing.md,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
  card: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  rowText: {
    flex: 1,
    gap: spacing.xs,
  },
  rowTitle: {
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '700',
  },
  rowBody: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 20,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  body: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 22,
  },
  error: {
    color: colors.warning,
    fontSize: typography.small,
    lineHeight: 21,
  },
  version: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 0.8,
    textAlign: 'center',
  },
});
