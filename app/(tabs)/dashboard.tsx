import { useState } from 'react';
import { SafeAreaView, ScrollView, View, TextInput, Button, StyleSheet, Alert, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebaseConfig';
import { fetchMedicineInformation } from '../../services/geminiService';
import MedicineCard from '../../components/MedicineCard';

export default function DashboardScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.replace('./(tabs)/index');
  };

  const handleSearch = async () => {
    if (!query) return Alert.alert('Escribe un medicamento');
    try {
      const res: string = await fetchMedicineInformation(query);
      setResults([res]); // guardamos como texto
    } catch (err: any) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Button title="Salir" onPress={handleSignOut} />
        <Text style={styles.title}>MediSearch</Text>
      </View>

      <TextInput
        placeholder="Buscar medicamento..."
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />
      <Button title="Buscar" onPress={handleSearch} />

      <ScrollView contentContainerStyle={styles.scroll}>
        {results.length === 0 ? (
          <Text style={styles.empty}>No hay resultados</Text>
        ) : (
          results.map((item, i) => <MedicineCard key={i} text={item} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    margin: 16,
  },
  scroll: { padding: 16 },
  empty: { textAlign: "center", color: "#777", marginTop: 20 },
});
