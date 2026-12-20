import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.logo}>EDUAPP</Text>
        <Text style={styles.subtitle}>Organiza tus cosos</Text>
      </View>
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>Menú principal</Text>
        <View style={styles.buttonBox}>
          <Button
            title="Mis cursos"
            color="#4E2FB0"
            onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
          />
        </View>
        <View style={styles.buttonBox}>
          <Button
            title="Mis tareas"
            color="#4E2FB0"
            onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
          />
        </View>
        <View style={styles.buttonBox}>
          <Button
            title="Perfil"
            color="#4E2FB0"
            onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E7DFF7',
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#C6B4EE',
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
  },
  logo: {
    color: '#927dc5',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#7B5FD1,
    textAlign: 'center',
    marginTop: 6,
  },
  menu: {
    backgroundColor: '#C6B4EE',
    padding: 20,
    borderRadius: 16,
    elevation: 3,
  },
  menuTitle: {
    color: '#7B5FD1',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  buttonBox: {
    backgroundColor: '#544486',
    borderRadius: 9,
    marginVertical: 6,
    overflow: 'hidden',
  },
});