import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfilScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image
            source={require("../../assets/images/foto_profil.jpg")} // pastikan gambar ini ADA
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>Nurhidayat</Text>
            <Text style={styles.email}>yayat@email.com</Text>
          </View>
        </View>
      </View>

      {/* Menu Utama */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="cart-outline" size={22} color="#05f505ff" />
          <Text style={styles.menuText}>Pesanan Saya</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="pricetag-outline" size={22} color="#05f505ff" />
          <Text style={styles.menuText}>Voucher Saya</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="location-outline" size={22} color="#05f505ff" />
          <Text style={styles.menuText}>Alamat Pengiriman</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="help-circle-outline" size={22} color="#05f505ff" />
          <Text style={styles.menuText}>Bantuan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="log-out-outline" size={22} color="#ff4444" />
          <Text style={[styles.menuText, { color: "#ff4444" }]}>Keluar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#05f505ff",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  userInfo: { flexDirection: "row", alignItems: "center" },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#fff",
    marginRight: 15,
  },

  name: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  email: { color: "#eaffea", fontSize: 14 },

  menuContainer: {
    backgroundColor: "#fff",
    marginTop: 20,
    borderRadius: 15,
    marginHorizontal: 15,
    elevation: 2,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 0.6,
    borderBottomColor: "#eee",
  },

  menuText: { marginLeft: 10, fontSize: 16, color: "#222" },
});
