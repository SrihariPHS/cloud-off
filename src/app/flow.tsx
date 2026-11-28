import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { FlowStep } from '../components/FlowStep';
import { FlowSummary } from '../components/FlowSummary';
import { Header } from '../components/Header';
import { SafetyDialog } from '../components/SafetyDialog';
import { Screen } from '../components/Screen';
import { findService } from '../domain/catalog';
import { getPendingFlowServices } from '../domain/status';
import { selectionHaptic, successHaptic } from '../lib/haptics';
import { useCloudOff } from '../state/CloudOffProvider';
import { colors, spacing, typography } from '../theme';

export default function FlowScreen() {
  const { ready } = useCloudOff();
  const [safetyAccepted, setSafetyAccepted] = useState(false);

  if (!ready) {
    return (
      <Screen>
        <Header title="CLOUD OFF" showBack />
        <View style={styles.loading}>
          <ActivityIndicator color={colors.text} />
          <Text style={styles.loadingText}>Preparing your checklist…</Text>
        </View>
      </Screen>
    );
  }

  if (!safetyAccepted) {
    return (
      <Screen>
        <Header
          title="CLOUD OFF"
          showBack
          rightLabel="EXIT"
          onRightPress={() => router.back()}
        />
        <SafetyDialog
          visible
          onCancel={() => router.back()}
          onContinue={() => setSafetyAccepted(true)}
        />
      </Screen>
    );
  }

  return <FlowRunner />;
}

function FlowRunner() {
  const {
    services,
    progress,
    getStatus,
    confirmOff,
    openDestination,
    setMasterSync,
    refreshMasterSync,
  } = useCloudOff();
  const [flowIds] = useState(() =>
    getPendingFlowServices(services, progress).map((service) => service.id.value),
  );
  const [index, setIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const attemptedMasterSync = useRef(false);

  const flowServices = useMemo(
    () =>
      flowIds.flatMap((id) => {
        const service = findService(services, id);
        return service ? [service] : [];
      }),
    [flowIds, services],
  );

  const masterService = flowServices.find(
    (service) => service.control.kind === 'androidMasterSync',
  );
  const [busy, setBusy] = useState(masterService !== undefined);

  useEffect(() => {
    if (!masterService || attemptedMasterSync.current) {
      return;
    }

    attemptedMasterSync.current = true;

    void setMasterSync(false)
      .catch(() => {
        setError('Android auto-sync could not be changed. You can open Settings instead.');
      })
      .finally(() => {
        setBusy(false);
      });
  }, [masterService, setMasterSync]);

  function advance() {
    setError(null);
    setIndex((current) => current + 1);
  }

  function handleConfirm() {
    if (!currentService) return;
    successHaptic();
    confirmOff(currentService);
    advance();
  }

  async function handleOpen() {
    if (!currentService) return;
    setBusy(true);
    setError(null);
    try {
      await openDestination(currentService);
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
      setError('Android auto-sync could not be changed. Open Settings instead.');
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

  const currentService = flowServices[index];

  return (
    <Screen>
      <Header
        title="CLOUD OFF"
        showBack
        rightLabel="EXIT"
        onRightPress={() => router.back()}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {currentService ? (
          <FlowStep
            key={currentService.id.value}
            service={currentService}
            status={getStatus(currentService)}
            position={index}
            total={flowServices.length}
            busy={busy}
            error={error}
            onOpen={() => void handleOpen()}
            onConfirm={handleConfirm}
            onNext={advance}
            onSkip={advance}
            onMasterChange={(enabled) => void handleMasterChange(enabled)}
            onRefresh={() => void handleRefresh()}
          />
        ) : (
          <FlowSummary
            services={services}
            progress={progress}
            onHome={() => router.replace('/')}
            onReview={() => router.replace('/')}
          />
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.huge,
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
});
