import { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { parseRupees } from "../domain/money";

type Props = {
  onAdd: (amountPaise: number, merchant: string) => void;
};

export default function AddExpenseForm({ onAdd }: Props) {
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const paise = parseRupees(amount);
    if (paise === null || paise === 0) {
      setError("Enter a valid amount, like 250 or 99.50");
      return;
    }
    onAdd(paise, merchant.trim() || "Unknown");
    setAmount("");
    setMerchant("");
    setError(null);
  }

  return (
    <View style={styles.box}>
      <TextInput
        style={styles.input}
        placeholder="Amount (₹)"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput
        style={styles.input}
        placeholder="Where / what (e.g. lunch)"
        value={merchant}
        onChangeText={setMerchant}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button title="Add expense" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#999", borderRadius: 6, padding: 10 },
  error: { color: "red" },
});