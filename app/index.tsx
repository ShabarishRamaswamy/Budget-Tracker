import { useRouter } from "expo-router";
import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  Animated,
  StyleSheet,
} from "react-native";
import { saveEntry } from "../lib/storage";

export default function NewEntryScreen() {
  const router = useRouter();
  const amountRef = useRef<TextInput>(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Focus amount & open numpad immediately
  useEffect(() => {
    const t = setTimeout(() => amountRef.current?.focus(), 100);
    return () => clearTimeout(t);
  }, []);

  const addScale = useRef(new Animated.Value(1)).current;

  const onAdd = async () => {
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      amountRef.current?.focus();
      return;
    }
    await saveEntry({
      amount: num,
      title: title.trim() || "",
      category: category.trim() || "",
      createdAt: Date.now(),
    });
    // Clear, keep keyboard ready for the next quick add, then exit if desired
    setTitle("");
    setAmount("");
    setCategory("");
    Keyboard.dismiss();
    router.push("/history");
  };

  const onCancel = () => {
    Keyboard.dismiss();
    router.push("/history");
  };

  const bounce = () => {
    Animated.sequence([
      Animated.timing(addScale, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.spring(addScale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Budget Tracker</Text>

      <View style={styles.card}>
        <TextInput
          ref={amountRef}
          value={amount}
          onChangeText={(t) => setAmount(t.replace(/[^0-9.]/g, ""))}
          keyboardType="decimal-pad"
          placeholder="Amount"
          placeholderTextColor="#999"
          style={styles.inputBig}
          returnKeyType="done"
          onSubmitEditing={onAdd}
        />
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          placeholderTextColor="#999"
          style={styles.input}
        />
        <TextInput
          value={category}
          onChangeText={setCategory}
          placeholder="Category"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <View style={styles.row}>
          <Pressable onPress={onCancel} style={({ pressed }) => [styles.secondaryBtn, pressed && styles.btnPressed]}>
            <Text style={styles.secondaryText}>Cancel</Text>
          </Pressable>

          <Animated.View style={{ transform: [{ scale: addScale }] }}>
            <Pressable
              onPress={() => { bounce(); onAdd(); }}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.btnPressed]}
            >
              <Text style={styles.primaryText}>Add</Text>
            </Pressable>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "800", color: "#000", marginBottom: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#000",
  },
  inputBig: {
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 10,
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    marginBottom: 18,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 10,
    fontSize: 18,
    color: "#000",
    marginBottom: 18,
  },
  row: { flexDirection: "row", gap: 12, marginTop: 6 },
  primaryBtn: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 999,
  },
  primaryText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: "#fff",
  },
  secondaryText: { color: "#000", fontSize: 16, fontWeight: "700" },
  btnPressed: { opacity: 0.8 },
});
