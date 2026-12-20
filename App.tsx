import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>UNIDAD EDUCATIVA TÉCNICO SALESIANO</Text>
        <Text style={styles.subtitle}>¡Bienvenido!</Text>
      </View>

      <View style={styles.menu}>
        <View style={styles.buttonBox}>
          <Button
            title="Oferta académica"
            color="#FFFFFF"
            onPress={() =>
              Alert.alert('Oferta académica', 'Aquí verás las carreras disponibles.')
            }
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Horarios"
            color="#FFFFFF"
            onPress={() =>
              Alert.alert('Horarios', 'Aquí puedes consultar tus clases.')
            }
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Contacto"
            color="#FFFFFF"
            onPress={() =>
              Alert.alert('Contacto', 'Escríbenos a contacto@institucion.edu')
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
    fontSize: 20,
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