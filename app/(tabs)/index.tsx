import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Shirt = {
  shirtName: string;
  shirtPrice: string;
  shirtDetail: string;
};

export default function ShirtListScreen() {
  const [allShirt, setAllShirt] = useState<Shirt[]>([]);

  useEffect(() => {
    loadShirt();
  }, [allShirt]);

  async function loadShirt() {
    const data = await AsyncStorage.getItem("shirt");
    if (data) setAllShirt(JSON.parse(data));
  }

  async function removeShirt(index: number) {
    const newShirt = allShirt.filter((_, i) => i !== index);
    setAllShirt(newShirt);
    await AsyncStorage.setItem("shirt", JSON.stringify(newShirt));
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Products</Text>
        <Text style={styles.subtitle}>รายการสินค้าทั้งหมด</Text>
      </View>

      <FlatList
        data={allShirt}
        keyExtractor={(_, i) => i.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <View style={styles.rowTop}>
              <Text style={styles.name}>{item.shirtName}</Text>
              <Text style={styles.price}>฿ {item.shirtPrice}</Text>
            </View>

            <Text style={styles.detail}>{item.shirtDetail}</Text>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeShirt(index)}
            >
              <Text style={styles.deleteText}>DELETE</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>ยังไม่มีสินค้า</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#000",
  },

  subtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },

  separator: {
    height: 1,
    backgroundColor: "#F0F0F0",
  },

  item: {
    paddingVertical: 20,
  },

  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#000",
  },

  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },

  detail: {
    marginTop: 6,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  deleteBtn: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
    width: 100,
  },

  deleteText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 1,
  },

  emptyBox: {
    marginTop: 150,
    alignItems: "center",
  },

  emptyText: {
    fontSize: 14,
    color: "#999",
  },
});
