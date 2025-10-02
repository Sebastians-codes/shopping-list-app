import { useCallback } from "react";
import {
  GestureResponderEvent,
  TouchableOpacity,
  type TouchableOpacityProps,
} from "react-native";
import * as Haptics from "expo-haptics";

type HapticButtonProps = TouchableOpacityProps;

function HapticButton({ onPress, ...rest }: HapticButtonProps) {
  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      Haptics.selectionAsync().catch(() => {});
      onPress?.(event);
    },
    [onPress],
  );

  return <TouchableOpacity {...rest} onPress={handlePress} />;
}

export { HapticButton };
