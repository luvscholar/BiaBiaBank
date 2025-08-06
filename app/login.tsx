import {Text, View, StyleSheet, TouchableOpacity,  TextInput, Alert} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const router = useRouter();
    const handleLogin = () => {
	    if (username=='' || password==''){
		    Alert.alert('Username or Password is empty');

        }else{
            router.replace('/');
        }
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <View>
               
                <TextInput
                    placeholder='username or email'
                    placeholderTextColor="#999"
                    style={styles.input} 
                    value={username}
                    onChangeText={setUsername}
                />
                <TextInput 
                    placeholder='Password'
                    placeholderTextColor="#999"
                    secureTextEntry
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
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
})