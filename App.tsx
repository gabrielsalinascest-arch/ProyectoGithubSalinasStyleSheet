import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.tag}>MI PERFIL</Text>
        <Text style={styles.name}>Gabriel Salinas</Text>
        <Text style={styles.data}>Curso: Segundo BGU</Text>
        <Text style={styles.data}>
          Especialidad: Desarrollo de Software
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E7DFF7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#C6B4EE',
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#A48AE0',
    elevation: 4,
  },
  tag: {
    color: '#7B5FD1',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },
  name: {
    color: '#4E2FB0',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  data: {
    color: '#3d2785',
    fontSize: 16,
    marginBottom: 9,
  },
});