
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginRegisterScreen() {
  const [activeTab, setActiveTab] = useState('login');

  return (
    <View style={styles.container}>
      <View style={styles.tabHeader}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'login' && styles.activeTab]}
          onPress={() => setActiveTab('login')}
        >
          <Text style={styles.tabText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'register' && styles.activeTab]}
          onPress={() => setActiveTab('register')}
        >
          <Text style={styles.tabText}>Register</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'login' ? (
        <View style={styles.form}>
          <TextInput placeholder="Email" style={styles.input} />
          <TextInput placeholder="Password" secureTextEntry style={styles.input} />
          <TouchableOpacity style={styles.submitBtn}><Text>Login</Text></TouchableOpacity>
          <Text style={styles.or}>Or continue with</Text>
          <View style={styles.socialIcons}>
            <TouchableOpacity style={styles.social}><Text>G</Text></TouchableOpacity>
            <TouchableOpacity style={styles.social}><Text>f</Text></TouchableOpacity>
            <TouchableOpacity style={styles.social}><Text>t</Text></TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.form}>
          <TextInput placeholder="Full Name" style={styles.input} />
          <TextInput placeholder="Email" style={styles.input} />
          <TextInput placeholder="Password" secureTextEntry style={styles.input} />
          <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input} />
          <TouchableOpacity style={styles.submitBtn}><Text>Register</Text></TouchableOpacity>
          <Text style={styles.or}>Or sign up with</Text>
          <View style={styles.socialIcons}>
            <TouchableOpacity style={styles.social}><Text>G</Text></TouchableOpacity>
            <TouchableOpacity style={styles.social}><Text>f</Text></TouchableOpacity>
            <TouchableOpacity style={styles.social}><Text>t</Text></TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0e5ec',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tabHeader: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    backgroundColor: '#e0e5ec',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  activeTab: {
    backgroundColor: '#d1d9e6',
  },
  tabText: {
    fontWeight: 'bold',
    color: '#555',
  },
  form: {
    width: '100%',
  },
  input: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#e0e5ec',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 3,
    elevation: 1,
  },
  submitBtn: {
    padding: 10,
    backgroundColor: '#e0e5ec',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 5, height: 5 },
    shadowRadius: 10,
    elevation: 3,
  },
  or: {
    textAlign: 'center',
    marginVertical: 15,
    fontSize: 14,
    color: '#666',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  social: {
    backgroundColor: '#e0e5ec',
    padding: 10,
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 3, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  }
});