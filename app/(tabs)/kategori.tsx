import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const itemWidth = (width - 48) / 2; // padding 16 + margin antar item

export default function Kategori() {
  const data = [
    { id: "1", name: "Elektronik", color: "#05f505ff", icon: <Ionicons name="laptop-outline" size={32} color="#fff" /> },
    { id: "2", name: "Pakaian", color: "#05f505ff", icon: <Ionicons name="shirt-outline" size={32} color="#fff" /> },
    { id: "3", name: "Makanan", color: "#05f505ff", icon: <Ionicons name="fast-food-outline" size={32} color="#fff" /> },
    { id: "4", name: "Perabotan", color: "#05f505ff", icon: <Ionicons name="bed-outline" size={32} color="#fff" /> },
    { id: "5", name: "Kecantikan", color: "#05f505ff", icon: <Ionicons name="color-palette-outline" size={32} color="#fff" /> },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kategori Produk</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.item, { backgroundColor: item.color, width: itemWidth }]}>
            {item.icon}
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", color: "#05f505ff", marginBottom: 16 },
  item: {
    height: 120,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  text: { fontSize: 16, color: "#fff", fontWeight: "bold", marginTop: 8, textAlign: "center" },
});
