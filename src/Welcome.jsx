import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, TouchableOpacity } from 'react-native';

export default function Welcome({ navigation }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 70,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.Image
          source={require('../assets/Images/Logo.jpg')}
          style={[styles.image, { transform: [{ scale: scaleAnim }] }]}
        />

        {/* Updated Welcome Text */}
        <Text style={styles.title}>
          <Text style={styles.name}>Welcome to </Text>
          <Text style={styles.brand}>CodeDocs</Text>
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.customButton, { backgroundColor: '#28a745' }]}
        onPress={() => navigation.navigate('CodeDocs')}
      >
        <Text style={styles.buttonText}>Get Started!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginTop: 50,
  },
  image: {
    width: 150,
    height: 200,
    marginTop: '35%',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginTop: 10,
  },
  name: {
    color: 'black',
    fontWeight:'bold'
  },
  brand: {
    color: 'blue',
    fontWeight: 'bold',
  },
  customButton: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    marginBottom: '10%',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
