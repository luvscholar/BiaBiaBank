import { Text, View, StyleSheet, TouchableOpacity, TextInput } from "react-native";

export default function TransferScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transfer Funds</Text>
      
      <View style={styles.card}>
        <TextInput
          placeholder="Account Number"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="Amount"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Transfer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a23',
    padding: 20,
  },
  title: {
    color: '#8fbff7',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#1e1e3f',
    padding: 20,
    borderRadius: 10,
  },
  input: {
    backgroundColor: '#2a2a4e',
    color: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2b7cff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
