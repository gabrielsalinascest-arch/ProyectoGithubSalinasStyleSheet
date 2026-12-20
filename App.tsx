import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenidos a mi app</Text>
      <Text style={styles.message}>
        Estoy aprendiendo React Native
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7DFF7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#C6B4EE',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 17,
    color: '#A48AE0',
    textAlign: 'center',
  },
});