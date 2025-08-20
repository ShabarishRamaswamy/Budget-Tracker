import React, { useEffect, useState, useMemo } from "react";
import { View, Text, SectionList, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { getAllEntriesGrouped, DaySection } from "../lib/storage";
import { formatCurrency, ymdToDisplay } from "../lib/format";

export default function HistoryScreen() {
  const router = useRouter();
  const [sections, setSections] = useState<DaySection[]>([]);

  const load = async () => {
    const s = await getAllEntriesGrouped();
    setSections(s);
  };

  useEffect(() => {
    const unsubscribe = router.addListener("focus", load);
    load();
    return unsubscribe;
  }, [router]);

  const totalToday = useMemo(() => {
    if (!sections.length) return 0;
    const today = sections.find(s => s.key === sections[0]?.key); // top is latest
    return today?.total ?? 0;
  }, [sections]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>History</Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.createdAt)}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{ymdToDisplay(section.key)}</Text>
            <Text style={styles.sectionTotal}>{formatCurrency(section.total)}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
            <View style={{ flex: 1 }}>
              {item.title ? <Text style={styles.title}>{item.title}</Text> : null}
              {item.category ? <Text style={styles.category}>{item.category}</Text> : null}
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        SectionSeparatorComponent={() => <View style={styles.sectionSep} />}
        contentContainerStyle={{ paddingBottom: 96 }}
      />

      <Pressable
        onPress={() => router.replace("/")}
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.8 }]}
        android_ripple={{ color: "#fff" }}
      >
        <Text style={styles.fabPlus}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "800", color: "#000", marginBottom: 8 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 18,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#000" },
  sectionTotal: { fontSize: 18, fontWeight: "800", color: "#000" },
  row: { flexDirection: "row", gap: 12, alignItems: "center", paddingVertical: 10 },
  amount: { fontWeight: "700", color: "#000", width: 90 },
  title: { color: "#000", fontSize: 16 },
  category: { color: "#666", fontSize: 12, marginTop: 2 },
  sep: { height: 1, backgroundColor: "#000", opacity: 0.1 },
  sectionSep: { height: 1, backgroundColor: "#000", opacity: 0.2, marginTop: 8 },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  fabPlus: { color: "#fff", fontSize: 30, lineHeight: 30, fontWeight: "800" },
});
