import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ProviderJuego from './providers/ProviderJuego';
import Juego from './page/Juego';

export default function App() {
  return (
    <ProviderJuego>
      <View style={styles.container}>
        <Juego />
        <StatusBar style="auto" />
      </View>
    </ProviderJuego>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});