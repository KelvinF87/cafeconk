import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapComponent({ cafeName, cafeDescription }) {
  const cafeLocation = {
    latitude: 40.416775,
    longitude: -3.703790,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Ubicación de la Cafetería</Text>
      <Text style={styles.sectionDescription}>
        Visita nuestra cafetería en el centro de la ciudad
      </Text>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={cafeLocation}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          <Marker
            coordinate={{
              latitude: cafeLocation.latitude,
              longitude: cafeLocation.longitude,
            }}
            title={cafeName}
            description={cafeDescription}
          />
        </MapView>
      </View>
      <View style={styles.locationInfo}>
        <Text style={styles.locationText}>
          📍 {cafeName}
        </Text>
        <Text style={styles.coordinatesText}>
          Lat: {cafeLocation.latitude.toFixed(4)}, Lng: {cafeLocation.longitude.toFixed(4)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  mapContainer: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 15,
  },
  map: {
    flex: 1,
  },
  locationInfo: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  coordinatesText: {
    fontSize: 12,
    color: '#666',
  },
});