import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Presiona el boton w</Text>
      <Text style={styles.description}>
        Presiona para recibir un mensajote
      </Text>
      <View style={styles.buttonBox}>
        <Button
          title="SALUDAR"
          color="#FFFFFF"
          onPress={() => {
            Alert.alert('Q más w', 'esta es mi app');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7DFF7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C6B4EE',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#A48AE0',
    textAlign: 'center',
    marginBottom: 22,
  },
  buttonBox: {
    width: 220,
    backgroundColor: '#7B5FD1',
    borderRadius: 10,
    padding: 3,
    overflow: 'hidden',
  },
});