import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CitySelectionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your City</Text>
      <Button title="Go to Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 20 }
});
