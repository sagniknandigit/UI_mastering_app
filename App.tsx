import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IntroScreenImage from './src/assets/Screens/IntroScreenImage';
import HomeScreen from './src/assets/Screens/HomeScreen';
import PaymentScreen from './src/assets/Screens/PaymentScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <PaymentScreen/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position:'relative'
  },
});
