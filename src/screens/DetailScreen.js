import React from 'react';
import { View, Text, Image, StyleSheet, Button, ScrollView } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { conference } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={conference.image} style={styles.image} />
      <Text style={styles.title}>{conference.title}</Text>
      <Text style={styles.speaker}>👤 {conference.speaker}</Text>
      <Text style={styles.time}>🕒 {conference.time}</Text>
      <Text style={styles.description}>{conference.description}</Text>

      <Button
        title="Ver ubicación del evento 📍"
        color="#007bff"
        onPress={() => navigation.navigate('Map')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  speaker: { fontSize: 16, marginBottom: 4 },
  time: { fontSize: 15, color: '#666', marginBottom: 8 },
  description: {
    textAlign: 'justify',
    fontSize: 14,
    color: '#444',
    marginBottom: 20,
  },
});
