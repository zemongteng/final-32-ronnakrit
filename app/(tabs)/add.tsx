import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Shirt = {
  shirtName: string;
  shirtPrice: string;
  shirtDetail: string;
};

export default function Home() {
  const [shirtName, setShirtName] = useState("");
  const [price, setPrice] = useState("");
  const [detail, setDetail] = useState("");
  const [allShirt, setAllShirt] = useState<Shirt[]>([]);

  useEffect(() => {
    loadShirt();
  }, [allShirt]);

  async function loadShirt() {
    const data = await AsyncStorage.getItem("shirt");
    if (data) setAllShirt(JSON.parse(data));
  }

  async function addShirt() {
    if (!shirtName || !price) return;

    const shirt: Shirt = {
      shirtName,
      shirtPrice: price,
      shirtDetail: detail,
    };

    const newShirt = [...allShirt, shirt];
    await AsyncStorage.setItem("shirt", JSON.stringify(newShirt));
    setAllShirt(newShirt);

    setShirtName("");
    setPrice("");
    setDetail("");
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" />

      {/* HERO SECTION */}
      <View style={styles.hero}>
        <Text style={styles.title}>Create Product</Text>
        <Text style={styles.subtitle}>เพิ่มสินค้าใหม่เข้าสู่ระบบ</Text>
      </View>

      {/* FORM CARD */}
      <View style={styles.formCard}>
        <View style={styles.field}>
          <Text style={styles.label}>ชื่อสินค้า</Text>
          <TextInput
            style={styles.inputLine}
            value={shirtName}
            onChangeText={setShirtName}
            placeholder="FW24 Collection"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>ราคา</Text>
          <TextInput
            style={styles.inputLine}
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            placeholder="5000"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>รายละเอียด</Text>
          <TextInput
            style={[styles.inputLine, styles.textArea]}
            value={detail}
            onChangeText={setDetail}
            multiline
            placeholder="ไซส์ / สี / วัสดุ"
            placeholderTextColor="#aaa"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.saveButton}
          onPress={addShirt}
        >
          <Text style={styles.saveText}>SAVE PRODUCT</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  hero: {
    paddingTop: 70,
    paddingHorizontal: 25,
    paddingBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
  },

  formCard: {
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  field: {
    marginBottom: 25,
  },

  label: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#000",
    marginBottom: 8,
  },

  inputLine: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
    fontSize: 16,
    color: "#000",
  },

  textArea: {
    height: 80,
    textAlignVertical: "top",
  },

  saveButton: {
    marginTop: 10,
    backgroundColor: "#000",
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: "center",
  },

  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 2,
  },
});


