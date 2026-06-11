import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Alert, Text, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Header from './components/Header';
import CategoryImage from './components/CategoryImage';
import CafeInfo from './components/CafeInfo';
import MapComponent from './components/MapComponent';


export default function App() {
  const [categoryImage, setCategoryImage] = useState(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [cameraRef, setCameraRef] = useState(null);
  const [cafeName, setCafeName] = useState('Café Bonito');
  const [cafeDescription, setCafeDescription] = useState('La mejor cafetería de la ciudad');
  const [cafeLocation] = useState({ latitude: 40.416775, longitude: -3.703790, latitudeDelta: 0.01, longitudeDelta: 0.01 });

  useEffect(() => {
    (async () => {
      const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (galleryPermission.status !== 'granted') {
        Alert.alert('Permiso necesario', 'Se necesita acceso a la galería para seleccionar imágenes.');
      }
    })();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) setCategoryImage(result.assets[0].uri);
  };

  const takePhoto = async () => {
    if (cameraRef) {
      const photo = await cameraRef.takePictureAsync({ allowsEditing: true, quality: 0.8 });
      setCategoryImage(photo.uri);
      setShowCamera(false);
    }
  };

  const showImageOptions = () => {
    Alert.alert('Seleccionar imagen de categoría', '¿De dónde quieres obtener la imagen?', [
      { text: 'Cámara', onPress: () => { if (permission?.status !== 'granted') requestPermission(); setShowCamera(true); } },
      { text: 'Galería', onPress: pickImage },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  if (showCamera) {
    return (
      <View style={styles.container}>
        <CameraView style={styles.camera} facing="back" ref={setCameraRef}>
          <View style={styles.cameraButtons}>
            <TouchableOpacity style={styles.cameraButton} onPress={() => setShowCamera(false)}>
              <Text style={styles.cameraButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.cameraButton, styles.captureButton]} onPress={takePhoto}>
              <Text style={styles.cameraButtonText}>Capturar</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Header />
      <CategoryImage
        categoryImage={categoryImage}
        setCategoryImage={setCategoryImage}
        permission={permission}
        requestPermission={requestPermission}
        showCamera={showCamera}
        setShowCamera={setShowCamera}
        pickImage={pickImage}
        showImageOptions={showImageOptions}
        cameraRef={cameraRef}
        setCameraRef={setCameraRef}
      />
      <CafeInfo onNameChange={setCafeName} onDescriptionChange={setCafeDescription} />
      <MapComponent cafeName={cafeName} cafeDescription={cafeDescription} />
      <View style={styles.footer}>
        <Text style={styles.footerText}>Cafeteria con K © 2026</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  camera: { flex: 1, justifyContent: 'flex-end' },
  cameraButtons: { flexDirection: 'row', justifyContent: 'space-around', padding: 30, backgroundColor: 'rgba(0,0,0,0.5)' },
  cameraButton: { backgroundColor: 'rgba(255,255,255,0.3)', padding: 15, borderRadius: 10, paddingHorizontal: 30 },
  captureButton: { backgroundColor: '#6F4E37' },
  cameraButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  footer: { padding: 30, alignItems: 'center' },
  footerText: { fontSize: 12, color: '#999' },
});