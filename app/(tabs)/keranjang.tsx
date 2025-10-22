import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Produk {
  id: string;
  nama: string;
  harga: number;
  gambar: any;
  jumlah: number;
  selected: boolean;
}

export default function Keranjang() {
  const [keranjang, setKeranjang] = useState<Produk[]>([
    { id: "1", nama: "Baju Kaos", harga: 200000, gambar: require("../../assets/images/baju.jpeg"), jumlah: 1, selected: false },
    { id: "2", nama: "Sepatu Sport", harga: 350000, gambar: require("../../assets/images/sepatu.jpeg"), jumlah: 1, selected: false },
    { id: "3", nama: "Kipas", harga: 100000, gambar: require("../../assets/images/kipas.jpeg"), jumlah: 1, selected: false },
    { id: "4", nama: "Oppo A5", harga: 2500000, gambar: require("../../assets/images/hp.jpeg"), jumlah: 1, selected: false },
    { id: "5", nama: "Sapu", harga: 30000, gambar: require("../../assets/images/sapu.jpeg"), jumlah: 1, selected: false },
    { id: "6", nama: "Gayung", harga: 20000, gambar: require("../../assets/images/gayung.jpeg"), jumlah: 1, selected: false },
    { id: "7", nama: "Bedak", harga: 30000, gambar: require("../../assets/images/bedak.jpeg"), jumlah: 1, selected: false },
    { id: "8", nama: "Face Wash", harga: 20000, gambar: require("../../assets/images/facewash.jpeg"), jumlah: 1, selected: false },
  ]);

  const total = keranjang
    .filter(item => item.selected)
    .reduce((sum, item) => sum + item.harga * item.jumlah, 0);

  const toggleSelect = (id: string) => {
    setKeranjang(
      keranjang.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const tambahJumlah = (id: string) => {
    setKeranjang(
      keranjang.map(item =>
        item.id === id ? { ...item, jumlah: item.jumlah + 1 } : item
      )
    );
  };

  const kurangJumlah = (id: string) => {
    setKeranjang(
      keranjang.map(item =>
        item.id === id && item.jumlah > 1 ? { ...item, jumlah: item.jumlah - 1 } : item
      )
    );
  };

  const hapusItem = (id: string) => {
    setKeranjang(keranjang.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Keranjang Belanja</Text>

      <FlatList
        data={keranjang}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {/* Checkbox kotak putih → hijau saat dicentang */}
            <TouchableOpacity
              onPress={() => toggleSelect(item.id)}
              style={[
                styles.checkbox,
                { backgroundColor: item.selected ? "#05f505ff" : "#fff" },
              ]}
            >
              {item.selected && (
                <Ionicons name="checkmark" size={16} color="white" />
              )}
            </TouchableOpacity>

            <Image source={item.gambar} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.nama}</Text>
              <Text style={styles.price}>Rp{(item.harga * item.jumlah).toLocaleString("id-ID")}</Text>

              <View style={styles.quantityContainer}>
                <TouchableOpacity onPress={() => kurangJumlah(item.id)} style={styles.qtyButton}>
                  <Text style={styles.qtyText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{item.jumlah}</Text>

                <TouchableOpacity onPress={() => tambahJumlah(item.id)} style={styles.qtyButton}>
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity onPress={() => hapusItem(item.id)}>
              <Ionicons name="trash-outline" size={24} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: Rp{total.toLocaleString("id-ID")}</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", color: "#05f505ff", marginBottom: 10 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  price: { color: "#05f505ff", marginTop: 4 },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  qtyButton: { backgroundColor: "#ddd", paddingHorizontal: 10, paddingVertical: 2, borderRadius: 5 },
  qtyText: { fontSize: 18, fontWeight: "bold" },
  qtyNumber: { marginHorizontal: 10, fontSize: 16 },
  footer: { marginTop: 20 },
  total: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  button: { backgroundColor: "#05f505ff", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
