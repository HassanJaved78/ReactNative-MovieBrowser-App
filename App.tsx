import { StatusBar, StyleSheet, Text, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { WishlistProvider } from './src/context/WishlistContext';

import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './src/query/QueryClient';

import { NavigationContainer } from '@react-navigation/native';

import BottomTab from './src/navigation/BottomTab';

function AppContent() {
  return (
    <SafeAreaView style={styles.container}>
      <WishlistProvider>
        <NavigationContainer>
          <BottomTab />
        </NavigationContainer>
      </WishlistProvider>
    </SafeAreaView>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        {/* <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} /> */}
        <StatusBar barStyle={'light-content'} />
        <AppContent />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#242427ff',
    // padding: 5,
  },
});

export default App;
