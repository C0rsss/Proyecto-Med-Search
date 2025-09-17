// app/(tabs)/index.tsx
import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { auth } from '../../firebase/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Faltan datos');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace('./(tabs)/dashboard'); // Redirige al dashboard si login OK
    } catch (err: any) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar sesión</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Contraseña" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
      <Button title="Entrar" onPress={handleLogin} />
      <Button title="Registrarse" onPress={() => router.push('./(tabs)/register')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:20 },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
  input:{ borderWidth:1, borderColor:'#ccc', padding:10, borderRadius:8, marginBottom:10 }
});
