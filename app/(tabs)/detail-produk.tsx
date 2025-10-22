import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DetailProduk() {
  const [selectedColor, setSelectedColor] = useState("Hitam");
  const [selectedSize, setSelectedSize] = useState("M");

  const colors = ["Hitam", "Putih", "Abu"];
  const sizes = ["M", "L", "XL"];

  const comments = [
    { id: "1", name: "Rudi", rating: 5, comment: "Bahannya nyaman dan adem 👍" },
    { id: "2", name: "Siti", rating: 4, comment: "Ukuran pas dan jahitannya rapi." },
    { id: "3", name: "Budi", rating: 5, comment: "Warna sesuai gambar, cepat sampai." },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 160 }}>
        {/* Gambar Produk */}
        <Image
          source={require("../../assets/images/baju.jpeg")}
          style={styles.image}
        />

        {/* Nama dan Harga */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>Baju Kaos Pria Premium</Text>
          <Text style={styles.price}>Rp200.000</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Ionicons
                key={i}
                name="star"
                size={18}
                color={i <= 4 ? "#FFD700" : "#ccc"}
              />
            ))}
            <Text style={styles.ratingText}>4.5 (120 ulasan)</Text>
          </View>

          {/* Pilihan Warna */}
          <View style={styles.optionBox}>
            <Text style={styles.sectionTitle}>Pilih Warna:</Text>
            <View style={styles.optionContainer}>
              {colors.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.option,
                    selectedColor === color && styles.optionSelected,
                  ]}
                  onPress={() => setSelectedColor(color)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedColor === color && { color: "#fff" },
                    ]}
                  >
                    {color}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Pilihan Ukuran */}
          <View style={styles.optionBox}>
            <Text style={styles.sectionTitle}>Pilih Ukuran:</Text>
            <View style={styles.optionContainer}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.option,
                    selectedSize === size && styles.optionSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedSize === size && { color: "#fff" },
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Komentar Pembeli */}
          <View style={styles.commentBox}>
            <Text style={styles.sectionTitle}>Komentar Pembeli</Text>
            {comments.map((c) => (
              <View key={c.id} style={styles.commentItem}>
                {/* Rating untuk komentar */}
                <View style={styles.commentRating}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Ionicons
                      key={i}
                      name="star"
                      size={14}
                      color={i <= c.rating ? "#FFD700" : "#ccc"}
                    />
                  ))}
                </View>
                <Text style={styles.commentName}>{c.name}:</Text>
                <Text style={styles.commentText}>{c.comment}</Text>
              </View>
            ))}
          </View>

          {/* Deskripsi Produk */}
          <View style={styles.detailBox}>
            <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
            <Text style={styles.desc}>
              Baju kaos ini terbuat dari bahan katun premium yang lembut dan
              adem, cocok digunakan untuk aktivitas harian. Jahitannya kuat dan
              rapi, serta mudah dipadukan dengan berbagai gaya pakaian.
            </Text>

            <Text style={styles.sectionTitle}>Spesifikasi:</Text>
            <Text style={styles.spec}>• Bahan: Katun Premium</Text>
            <Text style={styles.spec}>• Ukuran: M, L, XL</Text>
            <Text style={styles.spec}>• Warna: Hitam / Putih / Abu</Text>
            <Text style={styles.spec}>• Stok: 24 pcs</Text>
          </View>
        </View>
      </ScrollView>

      {/* Tombol Aksi */}
      <View style={styles.bottomButtons}>
        {/* Icon Pesan */}
        <TouchableOpacity style={styles.messageIcon}>
          <Ionicons name="chatbubble-outline" size={28} color="#0c7d00" />
        </TouchableOpacity>

        {/* Tombol Keranjang */}
        <TouchableOpacity style={[styles.button, styles.cartButton]}>
          <Ionicons name="cart-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Keranjang</Text>
        </TouchableOpacity>

        {/* Tombol Beli Sekarang */}
        <TouchableOpacity style={[styles.button, styles.buyButton]}>
          <Ionicons name="flash-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Beli Sekarang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  image: {
    width: "100%",
    height: 320,
    resizeMode: "cover",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  infoContainer: { padding: 20 },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 6,
  },

  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#05f505ff",
    marginBottom: 10,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  ratingText: {
    marginLeft: 8,
    color: "#555",
    fontSize: 14,
  },

  detailBox: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 6,
    color: "#333",
  },

  desc: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
    textAlign: "justify",
  },

  spec: {
    fontSize: 14,
    color: "#444",
    marginLeft: 8,
    marginTop: 2,
  },

  optionBox: {
    marginBottom: 16,
  },

  optionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  option: {
    borderWidth: 1,
    borderColor: "#0c9d00",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  optionSelected: {
    backgroundColor: "#0c9d00",
    borderColor: "#0c9d00",
  },

  optionText: {
    color: "#0c9d00",
    fontWeight: "bold",
  },

  commentBox: {
    marginBottom: 20,
  },

  commentItem: {
    marginBottom: 12,
  },

  commentRating: {
    flexDirection: "row",
    marginBottom: 2,
  },

  commentName: {
    fontWeight: "bold",
    color: "#222",
  },

  commentText: {
    color: "#555",
    marginLeft: 4,
  },

  bottomButtons: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },

  messageIcon: {
    marginRight: 10,
  },

  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    gap: 6,
    marginHorizontal: 4,
  },

  cartButton: {
    backgroundColor: "#05f505ff",
  },

  buyButton: {
    backgroundColor: "#0c9d00",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});
