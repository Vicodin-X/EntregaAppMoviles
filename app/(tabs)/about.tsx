import { StyleSheet, Text, View } from 'react-native';

// Esta es una pantalla súper básica. Solo muestra un texto centrado con un fondo oscuro para la pestaña "About".
export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>About screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
  },
});