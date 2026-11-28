import type { ReactNode } from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const PRESS_DURATION = 120;

interface PressableScaleProps extends Omit<PressableProps, 'style' | 'children'> {
  readonly children: ReactNode;
  readonly scale?: number;
  readonly style?: StyleProp<ViewStyle>;
}

export function PressableScale({
  children,
  scale = 0.97,
  style,
  disabled = false,
  hitSlop = 8,
  pressRetentionOffset = 16,
  onPressIn,
  onPressOut,
  ...pressableProps
}: PressableScaleProps) {
  const reducedMotion = useReducedMotion();
  const scaleValue = useSharedValue(1);
  const opacityValue = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.get() }],
    opacity: disabled ? 0.38 : opacityValue.get(),
  }));

  function handlePressIn(event: GestureResponderEvent) {
    onPressIn?.(event);
    if (disabled) {
      return;
    }

    if (reducedMotion) {
      opacityValue.set(
        withTiming(0.78, { duration: 100, easing: EASE_OUT }),
      );
      return;
    }

    opacityValue.set(1);
    scaleValue.set(
      withTiming(scale, { duration: PRESS_DURATION, easing: EASE_OUT }),
    );
  }

  function handlePressOut(event: GestureResponderEvent) {
    onPressOut?.(event);
    opacityValue.set(withTiming(1, { duration: PRESS_DURATION, easing: EASE_OUT }));
    scaleValue.set(withTiming(1, { duration: PRESS_DURATION, easing: EASE_OUT }));
  }

  return (
    <Pressable
      {...pressableProps}
      disabled={disabled}
      hitSlop={hitSlop}
      pressRetentionOffset={pressRetentionOffset}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View style={[style, animatedStyle]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
