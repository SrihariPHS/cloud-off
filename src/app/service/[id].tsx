import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SafetyNote } from '../../components/SafetyNote';
import { Screen } from '../../components/Screen';
import { SecondaryButton } from '../../components/SecondaryButton';
import { StatusBadge } from '../../components/StatusBadge';
import { StepList } from '../../components/StepList';
import { findService } from '../../domain/catalog';
import { presentStatus } from '../../domain/status';
import { destinationButtonLabel } from '../../lib/service-navigation';
import { selectionHaptic, successHaptic } from '../../lib/haptics';
import { useCloudOff } from '../../state/CloudOffProvider';
import { colors, radius, spacing, typography } from '../../theme';

export default function ServiceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    services,
    getStatus,
    confirmOff,
    resetStatus,
    refreshMasterSync,
    setMasterSync,
    openDestination,
  } = useCloudOff();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const service = typeof id === 'string' ? findService(services, id) : null;

  if (!service) {
    return (
      <Screen>
        <Header title="CLOUD OFF" showBack />
        <View style={styles.empty}>
          <Text style={styles.title}>Control not found.</Text>
          <Text style={styles.body}>
            It may not be available on this device or build.
          </Text>
        </View>
      </Screen>
    );
  }

  const status = getStatus(service);
  const presentation = presentStatus(status);
  const isMaster = service.control.kind === 'androidMasterSync';
  const showMasterSwitch =
    isMaster &&
    (status.kind === 'on' || (status.kind === 'off' && status.verification === 'os'));
  const openLabel = isMaster
    ? status.kind === 'manualRequired'
      ? 'OPEN SETTINGS'
      : null
    : service.control.kind === 'manual'
      ? destinationButtonLabel(service.control.destination)
      : null;
  const confirmationLabel =
    service.control.kind === 'manual'
      ? service.control.confirmationLabel
      : "I'VE TURNED AUTO-SYNC OFF";

  async function handleOpen() {
    if (!service) return;
    setBusy(true);
    setError(null);
    try {
      await openDestination(service);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The setting could not be opened.');
    } finally {
      setBusy(false);
    }
  }

  async function handleMasterChange(enabled: boolean) {
    setBusy(true);
    setError(null);
    try {
      const nextStatus = await setMasterSync(enabled);
      if (nextStatus.kind === 'on' || nextStatus.kind === 'off') {
        selectionHaptic();
      }
    } catch {
      setError('Android auto-sync could not be changed. Open Settings and check it manually.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRefresh() {
    setBusy(true);
    setError(null);
    try {
      await refreshMasterSync();
    } catch {
      setError('The current Android sync state could not be verified.');
    } finally {
      setBusy(false);
    }
  }

  function handleReset() {
    if (!service) return;
    if (isMaster) {
      void handleRefresh();
      return;
    }

    resetStatus(service);
  }

  function handleConfirm() {
    if (!service) return;
    Alert.alert(
      'Confirm this is off',
      'Only confirm after you changed the setting. CLOUD OFF cannot independently verify this app setting.',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'CONFIRM OFF',
          onPress: () => {
            successHaptic();
            confirmOff(service);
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
            {service.title}
          </Text>
          <Text style={styles.summary}>{service.summary}</Text>
          <StatusBadge status={status} />
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>{presentation.label}</Text>
          <Text style={styles.statusDetail}>{presentation.detail}</Text>
        </View>

        {showMasterSwitch ? (
          <View style={styles.masterCard}>
            <View style={styles.masterText}>
              <Text style={styles.masterTitle}>Android auto-sync</Text>
              <Text style={styles.masterDescription}>
                This is the real system setting, read back from Android after every change.
              </Text>
            </View>
            <Switch
              accessibilityLabel="Android auto-sync"
              value={status.kind === 'on'}
              disabled={busy}
              onValueChange={(enabled) => void handleMasterChange(enabled)}
              trackColor={{ false: colors.surfaceMuted, true: colors.text }}
              thumbColor={colors.inverse}
            />
          </View>
        ) : null}

        <StepList steps={service.steps} />

        {service.note ? <SafetyNote>{service.note}</SafetyNote> : null}

        {service.platform === 'ios' &&
        service.control.kind === 'manual' &&
        service.control.destination.kind === 'none' ? (
          <SafetyNote>
            Apple does not allow third-party apps to open arbitrary Settings pages.
            Follow the path above, then return here to confirm.
          </SafetyNote>
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.actions}>
          {openLabel ? (
            <SecondaryButton
              label={openLabel}
              onPress={() => void handleOpen()}
              disabled={busy}
              accessibilityHint="Returns here so you can confirm the change."
            />
          ) : null}

          {isMaster && status.kind === 'on' ? (
            <PrimaryButton
              label="TURN OFF AUTO-SYNC"
              onPress={() => void handleMasterChange(false)}
              disabled={busy}
            />
          ) : isMaster && status.kind === 'off' && status.verification === 'os' ? (
            <SecondaryButton
              label="REFRESH VERIFIED STATUS"
              onPress={() => void handleRefresh()}
              disabled={busy}
            />
          ) : isMaster && status.kind === 'notChecked' ? (
            <PrimaryButton
              label="CHECK STATUS"
              onPress={() => void handleRefresh()}
              disabled={busy}
            />
          ) : status.kind === 'off' ? (
            <PrimaryButton label="CHECK AGAIN" onPress={handleReset} disabled={busy} />
          ) : (
            <PrimaryButton
              label={confirmationLabel}
              onPress={handleConfirm}
              disabled={busy}
              accessibilityHint="Records your confirmation. This is not independent OS verification."
            />
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.huge,
    gap: spacing.xxl,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  body: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
    textAlign: 'center',
  },
  heading: {
    gap: spacing.md,
    paddingTop: spacing.lg,
  },
  summary: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
  statusCard: {
    gap: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  statusTitle: {
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  statusDetail: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 21,
  },
  masterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  masterText: {
    flex: 1,
    gap: spacing.xs,
  },
  masterTitle: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  masterDescription: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 20,
  },
  error: {
    color: colors.warning,
    fontSize: typography.small,
    lineHeight: 21,
  },
  actions: {
    gap: spacing.md,
  },
});
