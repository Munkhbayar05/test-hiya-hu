import { StyleSheet, Text, View } from "react-native";

import type { Product } from "../types/product";
import { AddButton } from "./AddButton";

type Props = {
  product: Product;
  onAdd: () => void;
};

// Нэг барааны мөр: нэр, үнэ, "Нэмэх" товч
export function ProductRow({ product, onAdd }: Props) {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}₮</Text>
      </View>
      <AddButton onPress={onAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  name: { fontSize: 16, fontWeight: "600" },
  price: { fontSize: 14, color: "#555", marginTop: 2 },
});
