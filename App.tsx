import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Mi agenda</Text>
        <Text style={styles.subtitle}>Gabriel Salinas</Text>
      </View>

      <View style={styles.menu}>
        <View style={styles.buttonBox}>
          <Button
            title="Clases"
            color="#353131"
            onPress={() =>
              Alert.alert('Clases del viernes', 'Matemáticas a las 8am y Programación a las 10am.')
            }
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Actividades"
            color="#222020"
            onPress={() =>
              Alert.alert('Actividades', 'Tarea de React Native para el viernes.')
            }
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Recordatorios"
            color="#332f2f"
            onPress={() =>
              Alert.alert('Recordatorios', 'No olvidar comprar café.')
            }
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAE7D6',
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#8C5A3C',
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 4,
  },
  title: {
    color: '#FFF7F0',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#E9B98F',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 8,
  },
  menu: {
    backgroundColor: '#FFF9F3',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E9B98F',
    elevation: 3,
  },
  buttonBox: {
    backgroundColor: '#C9855C',
    borderRadius: 9,
    marginVertical: 6,
    overflow: 'hidden',
  },
});