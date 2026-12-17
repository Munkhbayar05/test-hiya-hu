// Мини дэлгүүр: 1-р алхам
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

type Product = {
  id: string;
  name: string;
  price: number;
};

const PRODUCTS: Product[] = [
  { id: "1", name: "Цамц", price: 35000 },
  { id: "2", name: "Гутал", price: 120000 },
  { id: "3", name: "Малгай", price: 25000 },
  { id: "4", name: "Цүнх", price: 89000 },
];

export default function App() {
  const [cartCount, setCartCount] = useState(0); // сагсны тоо (state)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мини дэлгүүр</Text>
      <Text style={styles.cart}>Сагсанд: {cartCount} бараа</Text>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}₮</Text>
            </View>
            <Pressable
              style={styles.button}
              onPress={() => setCartCount((prev) => prev + 1)}
            >
              <Text style={styles.buttonText}>Нэмэх</Text>
            </Pressable>
          </View>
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
  cart: { fontSize: 16, marginTop: 4, marginBottom: 16, color: "#555" },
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
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
