import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useAnimatedValue,
} from "react-native";

type Props = {
  onPress: () => void;
};

// Дарахад жижгэрээд буцаж томордог ногоон товч
export function AddButton({ onPress }: Props) {
  const scale = useAnimatedValue(1);

  const pressIn = () =>
    Animated.spring(scale, { toValue: 0.9, useNativeDriver: true }).start();
  const pressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      tension: 120,
      useNativeDriver: true,
    }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={[styles.button, { transform: [{ scale }] }]}>
        <Text style={styles.buttonText}>Нэмэх</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#16a34a",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
