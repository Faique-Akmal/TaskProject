import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
// import { SafeAreaView } from 'react-native/types_generated/index';
import { SafeAreaView, StyleSheet } from 'react-native';

export default function App() {
  return (
     <SafeAreaView style={styles.container}>
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 },
  })
