// Мини дэлгүүр: 1-р алхам
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { CartSummary } from "./src/components/CartSummary";
import { ProductRow } from "./src/components/ProductRow";
import { PRODUCTS } from "./src/data/products";

const TOTAL_PRICE = PRODUCTS.reduce((total, item) => total + item.price, 0);

export default function App() {
  const [cartCount, setCartCount] = useState(0); // сагсны тоо (state)

  const addToCart = () => setCartCount((prev) => prev + 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мини дэлгүүр</Text>
      <CartSummary count={cartCount} total={TOTAL_PRICE} />
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductRow product={item} onAdd={addToCart} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 64,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  title: { fontSize: 24, fontWeight: "bold" },
});
