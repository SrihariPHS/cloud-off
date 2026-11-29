import React, {type CSSProperties, type ReactNode} from 'react';
import {z} from 'zod';
import {zColor} from '@remotion/zod-types';
import {loadFont} from '@remotion/fonts';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Img,
  Series,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

loadFont({family: 'CloudOff', url: staticFile('SFNS.ttf')});
loadFont({family: 'CloudOffBold', url: staticFile('Arial-Bold.ttf')});

export const filmSchema = z.object({
  accent: zColor(),
  repositoryUrl: z.string(),
});

type FilmProps = z.infer<typeof filmSchema>;

const INK = '#111111';
const PAPER = '#F5F5F2';
const MUTED = '#686863';
const WHITE = '#FFFFFF';
const BORDER = '#DEDED7';
const GREEN = '#245B3D';
const GREEN_BG = '#E8F1EB';
const AMBER = '#76591D';
const AMBER_BG = '#F4EEDF';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

function sceneOpacity(frame: number, duration: number) {
  return interpolate(
    frame,
    [0, 12, duration - 14, duration - 1],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
}

function Enter({
  children,
  delay = 0,
  distance = 54,
}: {
  children: ReactNode;
  delay?: number;
  distance?: number;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: 18, mass: 0.8, stiffness: 120},
    durationInFrames: 30,
  });

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
}

function SceneShell({
  children,
  background,
}: {
  children: ReactNode;
  background: string;
}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        opacity: sceneOpacity(frame, durationInFrames),
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

function PhoneMockup({
  src,
  width,
  height,
  style,
}: {
  src: string;
  width: number;
  height: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        width,
        height,
        padding: 10,
        borderRadius: 42,
        backgroundColor: INK,
        boxShadow: '0 36px 80px rgba(0,0,0,0.24)',
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: 32,
        }}
      />
    </div>
  );
}

function Pill({
  children,
  dark = false,
  style,
}: {
  children: ReactNode;
  dark?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '14px 22px',
        borderRadius: 999,
        border: `1px solid ${dark ? '#3A3A38' : BORDER}`,
        backgroundColor: dark ? '#1C1C1A' : WHITE,
        color: dark ? WHITE : INK,
        fontFamily: 'CloudOff',
        fontSize: 24,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ProblemScene() {
  const frame = useCurrentFrame();
  const words = ['Photos.', 'Messages.', 'Contacts.', 'Files.'];
  const slash = interpolate(frame, [50, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  return (
    <SceneShell background={INK}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Enter delay={4}>
          <div style={{fontFamily: 'CloudOff', fontSize: 25, letterSpacing: 5, color: '#B9B9B2'}}>
            THE CLOUD IS ALWAYS ON
          </div>
        </Enter>
        <div style={{display: 'flex', gap: 34, marginTop: 46}}>
          {words.map((word, index) => (
            <Enter key={word} delay={14 + index * 8} distance={70}>
              <div style={{fontFamily: 'CloudOffBold', fontSize: 104, color: WHITE}}>{word}</div>
            </Enter>
          ))}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 260,
            right: 260,
            top: 548,
            height: 12,
            borderRadius: 999,
            backgroundColor: '#2684FF',
            transform: `scaleX(${slash})`,
            transformOrigin: 'left center',
            boxShadow: '0 0 44px rgba(38,132,255,0.55)',
          }}
        />
        <Enter delay={70} distance={30}>
          <div style={{marginTop: 78, fontFamily: 'CloudOff', fontSize: 38, color: '#B9B9B2'}}>
            Your phone should not decide for you.
          </div>
        </Enter>
        {['Camera roll', 'Chat history', 'Address book', 'Documents'].map((label, index) => {
          const drift = Math.sin(frame / 24 + index * 1.7) * 12;
          return (
            <div
              key={label}
              style={{
                position: 'absolute',
                left: index % 2 === 0 ? 130 + index * 40 : 1390 - index * 25,
                top: 180 + index * 150 + drift,
              }}
            >
              <Pill dark>{label}</Pill>
            </div>
          );
        })}
      </AbsoluteFill>
    </SceneShell>
  );
}

function BrandScene({accent}: FilmProps) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phoneEnter = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: {damping: 20, mass: 0.9, stiffness: 110},
    durationInFrames: 42,
  });

  return (
    <SceneShell background={PAPER}>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 120, top: 110}}>
          <Enter delay={2}>
            <Img src={staticFile('icon.png')} style={{width: 104, height: 104, borderRadius: 26}} />
          </Enter>
          <Enter delay={10} distance={70}>
            <div style={{fontFamily: 'CloudOffBold', fontSize: 150, color: INK, letterSpacing: -7}}>
              CLOUD OFF
            </div>
          </Enter>
          <Enter delay={20}>
            <div style={{fontFamily: 'CloudOff', fontSize: 52, color: INK, marginTop: 8}}>
              Your data. Your device.
            </div>
          </Enter>
          <Enter delay={28}>
            <div style={{fontFamily: 'CloudOff', fontSize: 30, color: MUTED, marginTop: 28, maxWidth: 780, lineHeight: 1.45}}>
              One private, guided place to review automatic cloud backups and syncing.
            </div>
          </Enter>
          <Enter delay={40}>
            <div style={{marginTop: 54, display: 'flex', gap: 16}}>
              <Pill>iPhone</Pill>
              <Pill>Android</Pill>
              <Pill style={{borderColor: accent, color: accent}}>Offline-first</Pill>
            </div>
          </Enter>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 140,
            top: 90,
            display: 'flex',
            alignItems: 'center',
            gap: 36,
            opacity: phoneEnter,
            transform: `translateX(${interpolate(phoneEnter, [0, 1], [240, 0])}px)`,
          }}
        >
          <PhoneMockup src="ios-home.png" width={390} height={850} />
          <PhoneMockup src="android-home.png" width={350} height={780} style={{marginTop: 130}} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
}

function GuidedScene({accent}: FilmProps) {
  const frame = useCurrentFrame();
  const ring = interpolate(frame, [34, 54, 74], [0.6, 1, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneShell background={PAPER}>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 120, top: 150, width: 830}}>
          <Enter delay={2}>
            <div style={{fontFamily: 'CloudOff', fontSize: 26, letterSpacing: 4, color: MUTED}}>
              ONE BUTTON. ONE PROCESS.
            </div>
          </Enter>
          <Enter delay={10} distance={65}>
            <div style={{fontFamily: 'CloudOffBold', fontSize: 106, lineHeight: 1.03, color: INK, letterSpacing: -4}}>
              Find what matters.
              <br />
              Change what’s possible.
              <br />
              Confirm the rest.
            </div>
          </Enter>
          <div style={{marginTop: 52, display: 'flex', flexDirection: 'column', gap: 22}}>
            {['Only services relevant to this device', 'Real OS changes where allowed', 'Clear manual steps everywhere else'].map((line, index) => (
              <Enter key={line} delay={28 + index * 7} distance={28}>
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{width: 34, height: 34, borderRadius: 999, backgroundColor: accent, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'CloudOffBold', fontSize: 20}}>
                    {index + 1}
                  </div>
                  <div style={{fontFamily: 'CloudOff', fontSize: 30, color: INK}}>{line}</div>
                </div>
              </Enter>
            ))}
          </div>
          <Enter delay={58}>
            <div style={{marginTop: 48, padding: '24px 30px', borderRadius: 20, backgroundColor: WHITE, border: `1px solid ${BORDER}`, fontFamily: 'CloudOff', fontSize: 28, color: INK}}>
              Keep a backup first. Nothing in the cloud is deleted.
            </div>
          </Enter>
        </div>
        <div style={{position: 'absolute', right: 170, top: 84}}>
          <div style={{position: 'absolute', inset: -26, borderRadius: 70, border: `3px solid ${accent}`, opacity: ring, transform: `scale(${1 + (1 - ring) * 0.06})`}} />
          <PhoneMockup src="ios-home.png" width={450} height={980} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
}

function VerifiedScene({accent}: FilmProps) {
  const frame = useCurrentFrame();
  const toggleProgress = interpolate(frame, [34, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });
  const track = interpolateColors(frame, [34, 60], ['#111111', accent]);

  return (
    <SceneShell background={INK}>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 120, top: 170, width: 850}}>
          <Enter delay={2}>
            <div style={{fontFamily: 'CloudOff', fontSize: 26, letterSpacing: 4, color: '#B9B9B2'}}>
              ANDROID MASTER AUTO-SYNC
            </div>
          </Enter>
          <Enter delay={10} distance={60}>
            <div style={{fontFamily: 'CloudOffBold', fontSize: 118, lineHeight: 1.02, color: WHITE, letterSpacing: -5}}>
              Real setting.
              <br />
              Read back.
            </div>
          </Enter>
          <Enter delay={24}>
            <div style={{fontFamily: 'CloudOff', fontSize: 33, lineHeight: 1.45, color: '#C9C9C4', marginTop: 30, maxWidth: 760}}>
              CLOUD OFF writes the system setting, reads the actual value, and only then reports OFF.
            </div>
          </Enter>
          <Enter delay={36}>
            <div style={{marginTop: 48, display: 'flex', alignItems: 'center', gap: 28}}>
              <div style={{width: 156, height: 88, borderRadius: 999, backgroundColor: track, padding: 10, position: 'relative'}}>
                <div style={{position: 'absolute', top: 10, left: 10 + toggleProgress * 68, width: 68, height: 68, borderRadius: 999, backgroundColor: WHITE, boxShadow: '0 4px 12px rgba(0,0,0,0.2)'}} />
              </div>
              <div style={{fontFamily: 'CloudOffBold', fontSize: 34, color: WHITE}}>
                {toggleProgress > 0.5 ? 'OFF · VERIFIED' : 'ON · VERIFIED'}
              </div>
            </div>
          </Enter>
          <Enter delay={56}>
            <Pill dark style={{marginTop: 44, borderColor: '#3A3A38'}}>
              ContentResolver → permission check → write → read-back
            </Pill>
          </Enter>
        </div>
        <div style={{position: 'absolute', right: 160, top: 70}}>
          <PhoneMockup src="android-sync.png" width={470} height={1045} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
}

function StatusScene({accent}: FilmProps) {
  const cards = [
    {label: 'OFF · VERIFIED', body: 'The operating system returned the actual value.', bg: GREEN_BG, fg: GREEN},
    {label: 'OFF · YOU CONFIRMED', body: 'You checked it. CLOUD OFF says so plainly.', bg: GREEN_BG, fg: GREEN},
    {label: 'ON · VERIFIED', body: 'The setting is still enabled.', bg: AMBER_BG, fg: AMBER},
    {label: 'MANUAL ACTION REQUIRED', body: 'The app cannot change or verify this setting.', bg: '#ECECE7', fg: MUTED},
  ];

  return (
    <SceneShell background={PAPER}>
      <AbsoluteFill style={{padding: 110, alignItems: 'center'}}>
        <Enter delay={2}>
          <div style={{fontFamily: 'CloudOffBold', fontSize: 104, color: INK, letterSpacing: -4}}>
            Honest by design.
          </div>
        </Enter>
        <Enter delay={10}>
          <div style={{fontFamily: 'CloudOff', fontSize: 32, color: MUTED, marginTop: 12}}>
            A colour change is not proof.
          </div>
        </Enter>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 58, width: '100%'}}>
          {cards.map((card, index) => (
            <Enter key={card.label} delay={24 + index * 8} distance={44}>
              <div style={{backgroundColor: card.bg, borderRadius: 26, padding: '38px 42px', minHeight: 190, border: `2px solid ${index === 3 ? BORDER : card.bg}`}}>
                <div style={{fontFamily: 'CloudOffBold', fontSize: 35, color: card.fg, letterSpacing: 0.5}}>
                  {card.label}
                </div>
                <div style={{fontFamily: 'CloudOff', fontSize: 27, color: INK, marginTop: 18, lineHeight: 1.35}}>
                  {card.body}
                </div>
              </div>
            </Enter>
          ))}
        </div>
        <Enter delay={64}>
          <div style={{marginTop: 42, fontFamily: 'CloudOff', fontSize: 27, color: accent}}>
            No fake switches. No pretend lockdowns.
          </div>
        </Enter>
      </AbsoluteFill>
    </SceneShell>
  );
}

function EndScene({accent, repositoryUrl}: FilmProps) {
  const frame = useCurrentFrame();
  const line = interpolate(frame, [30, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  return (
    <SceneShell background={INK}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Enter delay={2} distance={30}>
          <Img src={staticFile('icon.png')} style={{width: 118, height: 118, borderRadius: 30}} />
        </Enter>
        <Enter delay={10} distance={55}>
          <div style={{fontFamily: 'CloudOffBold', fontSize: 142, color: WHITE, letterSpacing: -6, marginTop: 24}}>
            CLOUD OFF
          </div>
        </Enter>
        <Enter delay={20}>
          <div style={{fontFamily: 'CloudOff', fontSize: 43, color: '#C9C9C4', marginTop: 6}}>
            Your data. Your device.
          </div>
        </Enter>
        <Enter delay={30}>
          <div style={{display: 'flex', gap: 18, marginTop: 42}}>
            <Pill dark>No accounts</Pill>
            <Pill dark>No ads</Pill>
            <Pill dark>No analytics</Pill>
          </div>
        </Enter>
        <Enter delay={42}>
          <div style={{fontFamily: 'CloudOff', fontSize: 30, color: WHITE, marginTop: 40}}>
            Nothing in the cloud is deleted.
          </div>
        </Enter>
        <div style={{width: 640, height: 8, borderRadius: 999, backgroundColor: '#2A2A27', marginTop: 44, overflow: 'hidden'}}>
          <div style={{height: '100%', width: '100%', backgroundColor: accent, transform: `scaleX(${line})`, transformOrigin: 'left center'}} />
        </div>
        <Enter delay={54}>
          <div style={{fontFamily: 'CloudOff', fontSize: 25, color: '#B9B9B2', marginTop: 30}}>
            {repositoryUrl}
          </div>
        </Enter>
      </AbsoluteFill>
    </SceneShell>
  );
}

function SafetyScene({accent}: FilmProps) {
  return (
    <SceneShell background={PAPER}>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 120, top: 150, width: 830}}>
          <Enter delay={2}>
            <div style={{fontFamily: 'CloudOff', fontSize: 26, letterSpacing: 4, color: MUTED}}>
              SAFETY FIRST
            </div>
          </Enter>
          <Enter delay={10} distance={65}>
            <div style={{fontFamily: 'CloudOffBold', fontSize: 106, lineHeight: 1.03, color: INK, letterSpacing: -4}}>
              The warning
              <br />
              comes first.
            </div>
          </Enter>
          <Enter delay={24}>
            <div style={{fontFamily: 'CloudOff', fontSize: 33, lineHeight: 1.45, color: MUTED, marginTop: 30, maxWidth: 760}}>
              Turning off backups means new photos and files won&apos;t be backed up until you turn it back on.
            </div>
          </Enter>
          <Enter delay={36}>
            <div style={{marginTop: 48, padding: '24px 30px', borderRadius: 20, backgroundColor: AMBER_BG, border: `1px solid ${BORDER}`, fontFamily: 'CloudOff', fontSize: 28, color: INK}}>
              Keep a backup first. Nothing in the cloud is deleted.
            </div>
          </Enter>
          <Enter delay={48}>
            <div style={{marginTop: 28, fontFamily: 'CloudOff', fontSize: 27, color: accent}}>
              Even a direct link stops at the warning.
            </div>
          </Enter>
        </div>
        <div style={{position: 'absolute', right: 170, top: 84}}>
          <PhoneMockup src="ios-safety.png" width={450} height={980} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
}

function IPhoneScene({accent}: FilmProps) {
  return (
    <SceneShell background={PAPER}>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 120, top: 150, width: 830}}>
          <Enter delay={2}>
            <div style={{fontFamily: 'CloudOff', fontSize: 26, letterSpacing: 4, color: MUTED}}>
              IPHONE, GUIDED
            </div>
          </Enter>
          <Enter delay={10} distance={65}>
            <div style={{fontFamily: 'CloudOffBold', fontSize: 106, lineHeight: 1.03, color: INK, letterSpacing: -4}}>
              Guided,
              <br />
              step by step.
            </div>
          </Enter>
          <Enter delay={24}>
            <div style={{fontFamily: 'CloudOff', fontSize: 33, lineHeight: 1.45, color: MUTED, marginTop: 30, maxWidth: 760}}>
              Apple doesn&apos;t let apps change iCloud settings, so every iPhone step is shown by hand.
            </div>
          </Enter>
          <div style={{marginTop: 52, display: 'flex', flexDirection: 'column', gap: 22}}>
            {['The exact Settings path, on screen', 'Photos, Backup and iCloud Drive — one by one', 'Confirm each one in the app'].map((line, index) => (
              <Enter key={line} delay={36 + index * 7} distance={28}>
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{width: 34, height: 34, borderRadius: 999, backgroundColor: accent, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'CloudOffBold', fontSize: 20}}>
                    {index + 1}
                  </div>
                  <div style={{fontFamily: 'CloudOff', fontSize: 30, color: INK}}>{line}</div>
                </div>
              </Enter>
            ))}
          </div>
        </div>
        <div style={{position: 'absolute', right: 170, top: 84}}>
          <PhoneMockup src="ios-service.png" width={450} height={980} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
}

function PrivacyScene({accent}: FilmProps) {
  return (
    <SceneShell background={INK}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Enter delay={2}>
          <div style={{fontFamily: 'CloudOff', fontSize: 26, letterSpacing: 4, color: '#B9B9B2'}}>
            PRIVATE BY DESIGN
          </div>
        </Enter>
        <Enter delay={10} distance={60}>
          <div style={{fontFamily: 'CloudOffBold', fontSize: 118, lineHeight: 1.02, color: WHITE, letterSpacing: -5, marginTop: 20, textAlign: 'center'}}>
            A local checklist.
            <br />
            Not a cloud service.
          </div>
        </Enter>
        <Enter delay={26}>
          <div style={{fontFamily: 'CloudOff', fontSize: 32, color: '#C9C9C4', marginTop: 30, textAlign: 'center'}}>
            Your checklist never leaves your phone.
          </div>
        </Enter>
        <Enter delay={38}>
          <div style={{display: 'flex', gap: 18, marginTop: 52}}>
            <Pill dark>No account</Pill>
            <Pill dark>No analytics</Pill>
            <Pill dark>No ads</Pill>
            <Pill dark style={{borderColor: accent, color: accent}}>No server</Pill>
          </div>
        </Enter>
        <Enter delay={52}>
          <div style={{fontFamily: 'CloudOff', fontSize: 28, color: '#B9B9B2', marginTop: 48}}>
            Reset clears it. Nothing else changes.
          </div>
        </Enter>
      </AbsoluteFill>
    </SceneShell>
  );
}

export const CloudOffFilm: React.FC<FilmProps> = (props) => {
  return (
    <AbsoluteFill style={{backgroundColor: INK}}>
      <Audio src={staticFile('soundtrack.wav')} volume={0.42} />
      <Series>
        <Series.Sequence durationInFrames={105} name="The problem">
          <ProblemScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={105} name="CLOUD OFF reveal">
          <BrandScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135} name="One guided process">
          <GuidedScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135} name="Real Android control">
          <VerifiedScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120} name="Honest statuses">
          <StatusScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120} name="Privacy and close">
          <EndScene {...props} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export const CloudOffComposition = () => (
  <Composition
    id="CloudOffDemo"
    component={CloudOffFilm}
    durationInFrames={720}
    fps={30}
    width={1920}
    height={1080}
    schema={filmSchema}
    defaultProps={{
      accent: '#2684FF',
      repositoryUrl: 'github.com/SrihariPHS/cloud-off',
    }}
  />
);

// Longer explainer cut: the 24-second demo plus a safety scene, a guided
// iPhone scene and a privacy scene. 1170 frames at 30 fps is 39 seconds.
// No soundtrack here — the demo's track is about 24 seconds long.
export const CloudOffExplainer: React.FC<FilmProps> = (props) => {
  return (
    <AbsoluteFill style={{backgroundColor: INK}}>
      <Series>
        <Series.Sequence durationInFrames={105} name="The problem">
          <ProblemScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={105} name="CLOUD OFF reveal">
          <BrandScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135} name="One guided process">
          <GuidedScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150} name="Safety first">
          <SafetyScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135} name="Real Android control">
          <VerifiedScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150} name="iPhone, guided">
          <IPhoneScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120} name="Honest statuses">
          <StatusScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150} name="Private by design">
          <PrivacyScene {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120} name="Privacy and close">
          <EndScene {...props} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export const CloudOffExplainerComposition = () => (
  <Composition
    id="CloudOffExplainer"
    component={CloudOffExplainer}
    durationInFrames={1170}
    fps={30}
    width={1920}
    height={1080}
    schema={filmSchema}
    defaultProps={{
      accent: '#2684FF',
      repositoryUrl: 'github.com/SrihariPHS/cloud-off',
    }}
  />
);
