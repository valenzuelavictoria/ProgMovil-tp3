import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import ConferenceCard from '../components/ConferenceCard';
import { initAndSeedIfEmpty, getConferences } from '../db/database';
import { imageMap } from '../utils/imageMap';

export default function HomeScreen({ navigation }) {
  const [confs, setConfs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFromDB = async () => {
    setLoading(true);
    try {
      // crea tabla y carga datos si está vacía
      await initAndSeedIfEmpty();

      // lee conferencias desde la base
      const rows = await getConferences();

      // agrega el require() correcto según el nombre de imagen
      const withImages = rows.map((r) => ({
        ...r,
        image: imageMap[r.imageName] || null,
      }));

      setConfs(withImages);
    } catch (err) {
      console.error('Error al cargar datos desde SQLite:', err);
    } finally {
      setLoading(false);
    }
  };

  // se ejecuta al iniciar la pantalla
  useEffect(() => {
    loadFromDB();

    // recarga al volver a Home
    const unsubscribe = navigation.addListener('focus', loadFromDB);
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={{ marginTop: 10 }}>Cargando conferencias...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={confs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ConferenceCard
            item={item}
            onPress={() => navigation.navigate('Detail', { conference: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
