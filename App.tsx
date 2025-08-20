import React, { useState } from "react";
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  View,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [items, setItems] = useState<
    { id: string; title: string; amount: string }[]
  >([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addItem = () => {
    if (!title || !amount) return;
    setItems([...items, { id: Date.now().toString(), title, amount }]);
    setTitle("");
    setAmount("");
  };

  const renderItem = ({ item }: any) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 12,
        borderBottomWidth: 1,
      }}
    >
      <TextInput
        value={item.title}
        style={{ flex: 1, marginRight: 10, color: "black" }}
        onChangeText={(text) =>
          setItems(
            items.map((i) => (i.id === item.id ? { ...i, title: text } : i))
          )
        }
      />
      <TextInput
        value={item.amount}
        keyboardType="numeric"
        style={{ width: 80, textAlign: "right", color: "black" }}
        onChangeText={(text) =>
          setItems(
            items.map((i) => (i.id === item.id ? { ...i, amount: text } : i))
          )
        }
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 16, color: "black" }}>
        Budget Tracker
      </Text>

      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        <TextInput
          placeholder="Title"
          placeholderTextColor="gray"
          value={title}
          onChangeText={setTitle}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "black",
            marginRight: 8,
            padding: 8,
            color: "black",
          }}
        />
        <TextInput
          placeholder="Amount"
          placeholderTextColor="gray"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          style={{
            width: 100,
            borderWidth: 1,
            borderColor: "black",
            padding: 8,
            color: "black",
          }}
        />
      </View>

      <TouchableOpacity
        onPress={addItem}
        style={{
          backgroundColor: "black",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Add</Text>
      </TouchableOpacity>

      <FlatList data={items} renderItem={renderItem} keyExtractor={(item) => item.id} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0, // ✅ fixes Android overlap
  },
});
