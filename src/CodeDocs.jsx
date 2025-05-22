import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function CodeDocs({ navigation }) {
  const slideAnims = [
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
  ];

  useEffect(() => {
    const animations = slideAnims.map((anim, i) =>
      Animated.timing(anim, {
        toValue: 0,
        duration: 500,
        delay: i * 200,
        useNativeDriver: true,
      })
    );
    Animated.stagger(200, animations).start();
  }, []);

  const buttonData = [
    { label: 'Front-End Languages', route: 'Frontend' },
    { label: 'Back-End Languages', route: 'Backend' },
    { label: 'Database Languages', route: 'DataBase' },
    { label: 'System-Level Languages', route: 'SystemLevel' },
  ];

  return (
    <ImageBackground
      source={require('../assets/Images/background.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['#ffffff', '#a1c4fd']}
        style={styles.overlay}
      />
      <View style={styles.container}>
        {buttonData.map((btn, index) => (
          <Animated.View
            key={btn.label}
            style={{
              transform: [{ translateX: slideAnims[index] }],
              marginVertical: 12,
            }}
          >
            <Pressable onPress={() => navigation.navigate(btn.route)}>
              <LinearGradient
                colors={['#232526', '#414345']} 
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
              >
                <Text style={styles.boxText}>{btn.label}</Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width,
    height,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    paddingHorizontal: 20,
  },
  gradient: {
    width: width * 0.8,
    paddingVertical: 22,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  boxText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
