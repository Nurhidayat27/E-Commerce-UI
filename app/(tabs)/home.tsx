import { View, Text, StyleSheet, ScrollView, Image, TextInput } from "react-native";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const products = [
    { id: "1", name: "Baju Kaos", price: "Rp200.000", image: require("../../assets/images/baju.jpeg") },
    { id: "2", name: "Sepatu Sekolah", price: "Rp350.000", image: require("../../assets/images/sepatu.jpeg") },
    { id: "3", name: "Kipas", price: "Rp100.000", image: require("../../assets/images/kipas.jpeg") },
    { id: "4", name: "Oppo A5", price: "Rp350.000", image: require("../../assets/images/hp.jpeg") },
    { id: "5", name: "Sapu", price: "Rp30.000", image: require("../../assets/images/sapu.jpeg") },
    { id: "6", name: "Gayung", price: "Rp20.000", image: require("../../assets/images/gayung.jpeg") },
    { id: "7", name: "Bedak", price: "Rp200.000", image: require("../../assets/images/bedak.jpeg") },
    { id: "8", name: "Face Wash", price: "Rp36.000", image: require("../../assets/images/facewash.jpeg") },
    { id: "8", name: "Burger", price: "Rp36.000", image: require("../../assets/images/berger.jpeg") },
    { id: "8", name: "Minuman Startbucks", price: "Rp80.000", image: require("../../assets/images/minuman.jpeg") },
    { id: "1", name: "Baju Kaos", price: "Rp200.000", image: require("../../assets/images/baju.jpeg") },
    { id: "2", name: "Sepatu Sekolah", price: "Rp350.000", image: require("../../assets/images/sepatu.jpeg") },
    { id: "3", name: "Kipas", price: "Rp100.000", image: require("../../assets/images/kipas.jpeg") },
    { id: "4", name: "Oppo A5", price: "Rp350.000", image: require("../../assets/images/hp.jpeg") },
    { id: "5", name: "Sapu", price: "Rp30.000", image: require("../../assets/images/sapu.jpeg") },
    { id: "6", name: "Gayung", price: "Rp20.000", image: require("../../assets/images/gayung.jpeg") },
    { id: "7", name: "Bedak", price: "Rp200.000", image: require("../../assets/images/bedak.jpeg") },
    { id: "8", name: "Face Wash", price: "Rp36.000", image: require("../../assets/images/facewash.jpeg") },
    { id: "8", name: "Burger", price: "Rp36.000", image: require("../../assets/images/berger.jpeg") },
    { id: "8", name: "Minuman Startbucks", price: "Rp80.000", image: require("../../assets/images/minuman.jpeg") },
    { id: "1", name: "Baju Kaos", price: "Rp200.000", image: require("../../assets/images/baju.jpeg") },
    { id: "2", name: "Sepatu Sekolah", price: "Rp350.000", image: require("../../assets/images/sepatu.jpeg") },
    { id: "3", name: "Kipas", price: "Rp100.000", image: require("../../assets/images/kipas.jpeg") },
    { id: "4", name: "Oppo A5", price: "Rp350.000", image: require("../../assets/images/hp.jpeg") },
    { id: "5", name: "Sapu", price: "Rp30.000", image: require("../../assets/images/sapu.jpeg") },
    { id: "6", name: "Gayung", price: "Rp20.000", image: require("../../assets/images/gayung.jpeg") },
    { id: "7", name: "Bedak", price: "Rp200.000", image: require("../../assets/images/bedak.jpeg") },
    { id: "8", name: "Face Wash", price: "Rp36.000", image: require("../../assets/images/facewash.jpeg") },
    { id: "8", name: "Burger", price: "Rp36.000", image: require("../../assets/images/berger.jpeg") },
    { id: "8", name: "Minuman Startbucks", price: "Rp80.000", image: require("../../assets/images/minuman.jpeg") },
  ];

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Dayat Serba Serbi</Text>
      <Text style={styles.subtitle}>Selamat datang di toko serba ada!</Text>

      {/* Search Bar (tetap di atas) */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari produk..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Daftar produk scrollable */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.productContainer}>
          {filteredProducts.map(product => (
            <View key={product.id} style={styles.card}>
              <Image source={product.image} style={styles.image} />
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.price}>{product.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 26, fontWeight: "bold", color: "#05f505ff" },
  subtitle: { color: "#555", marginBottom: 10 },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  productContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  card: {
    width: "48%",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    elevation: 2,
  },
  image: { width: 100, height: 100, borderRadius: 10 },
  productName: { fontWeight: "600", marginTop: 8, color: "#222" },
  price: { color: "#05f505ff", marginTop: 4, fontWeight: "bold" },
});
