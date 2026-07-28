import React, { useState } from 'react';
import { StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { PanoramasScreen } from './src/screens/PanoramasScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#090d16" />
      <PanoramasScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090d16',
  },
});
