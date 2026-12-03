import { useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import AddExpenseForm from "./src/ui/AddExpenseForm";
import { formatRupees } from "./src/domain/money";
import type { Expense } from "./src/domain/types";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function addExpense(amountPaise: number, merchant: string) {
    const expense: Expense = {
      id: `${Date.now()}-${Math.random()}`, // temporary, replaced when we add the DB
      amountPaise,
      merchant,
      occurredAt: Date.now(),
    };
    setExpenses((prev) => [expense, ...prev]);
  }

  const totalPaise = expenses.reduce((sum, e) => sum + e.amountPaise, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FinMate</Text>
      <Text style={styles.total}>Total: {formatRupees(totalPaise)}</Text>

      <AddExpenseForm onAdd={addExpense} />

      <FlatList
        data={expenses}
        keyExtractor={(e) => e.id}
        ListEmptyComponent={<Text>No expenses yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.merchant}>{item.merchant}</Text>
            <Text>{formatRupees(item.amountPaise)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: "bold" },
  total: { fontSize: 16, marginVertical: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  merchant: { fontWeight: "500" },
});