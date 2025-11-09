import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, Platform } from 'react-native';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Cargamos el componente de mapa solo si NO estamos en web
  const [Maps, setMaps] = useState(null);
  useEffect(() => {
    if (Platform.OS !== 'web') {
      // import dinámico, no lo carga en la web 
      import('react-native-maps').then((maps) => setMaps(maps));
    }
  }, []);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permiso de ubicación denegado');
        return;
      }
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    })();
  }, []);

  // En la web, mostramos mensaje en lugar del mapa
  if (Platform.OS === 'web') {
    return (
      <View style={styles.centered}>
        <Text>🗺️ El mapa no está disponible en la versión web.</Text>
      </View>
    );
  }

  // Si el mapa aún no fue cargado dinámicamente
  if (!Maps) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Cargando módulo de mapa...</Text>
      </View>
    );
  }

  // Si no tenemos ubicación todavía
  if (!location) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>{errorMsg || 'Obteniendo ubicación...'}</Text>
      </View>
    );
  }

  const { default: MapView, Marker } = Maps;

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker
        coordinate={location}
        title="ConfBeer"
        description="Evento de cerveceros artesanales 🍺"
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
