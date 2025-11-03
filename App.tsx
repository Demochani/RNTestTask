import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/navigation';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import FlashMessage from 'react-native-flash-message';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <KeyboardProvider>
        <Navigation />
      </KeyboardProvider>
      <FlashMessage position="top" duration={2000} />
    </SafeAreaProvider>
  );
}

export default App;
