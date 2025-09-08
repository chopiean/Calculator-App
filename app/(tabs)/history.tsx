import React from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";
import { historyData } from "./calculator";

export default function HistoryScreen() {
    return (
        <View style={styles.container}>
          <Text style={styles.title}>History</Text>
          <FlatList
            data={historyData}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
          />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
    item: { fontSize: 16, marginVertical: 5 },
  });