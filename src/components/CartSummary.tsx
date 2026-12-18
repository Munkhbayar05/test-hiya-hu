import { useEffect } from "react";
import { Animated, StyleSheet, Text, useAnimatedValue } from "react-native";

type Props = {
  count: number;
  total: number;
};

// Сагсны тоо, нийт үнэ. Тоо өөрчлөгдөхөд текст "үсэрнэ"
export function CartSummary({ count, total }: Props) {
  const bounce = useAnimatedValue(1);

  useEffect(() => {
    if (count === 0) return;
    bounce.setValue(1.3);
    Animated.spring(bounce, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  }, [count, bounce]);

  return (
    <>
      <Animated.Text style={[styles.text, { transform: [{ scale: bounce }] }]}>
        Сагсанд: {count} бараа
      </Animated.Text>
      <Text style={styles.text}>Нийт үнэ: {total}₮</Text>
    </>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    marginTop: 4,
    marginBottom: 16,
    color: "#555",
    alignSelf: "flex-start",
  },
});
