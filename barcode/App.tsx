import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Camera, CameraView } from 'expo-camera';

type ScannedBarcode = {
  type: string;
  data: string;
};

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scannedValue, setScannedValue] = useState<string | null>(null);
  const [isScanningEnabled, setIsScanningEnabled] = useState(true);

  useEffect(() => {
    const requestPermission = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    requestPermission();
  }, []);

  const handleBarcodeScanned = (result: ScannedBarcode) => {
    if (!isScanningEnabled) return;

    console.log('Barcode:', result);
    setScannedValue(result.data);
    setIsScanningEnabled(false);
  };

  const resetScanner = () => {
    setScannedValue(null);
    setIsScanningEnabled(true);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
        <Text style={styles.infoText}>Requesting camera permission…</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No access to camera</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
        onBarcodeScanned={isScanningEnabled ? handleBarcodeScanned : undefined}
      />

      <View style={styles.resultContainer}>
        <Text style={styles.title}>EAN Barcode Reader</Text>

        {scannedValue ? (
          <>
            <Text style={styles.label}>Scanned EAN code:</Text>
            <Text style={styles.value}>{scannedValue}</Text>

            <TouchableOpacity style={styles.button} onPress={resetScanner}>
              <Text style={styles.buttonText}>Scan another</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={styles.infoText}>Point the camera at an EAN barcode.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  camera: { flex: 3 },
  resultContainer: { flex: 2, padding: 24, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', color: '#f9fafb', marginBottom: 16 },
  label: { fontSize: 16, color: '#9ca3af', marginBottom: 4 },
  value: { fontSize: 24, fontWeight: '700', color: '#22c55e', marginBottom: 24 },
  infoText: { fontSize: 14, color: '#9ca3af' },
  errorText: { fontSize: 16, color: '#f97373' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  button: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: '#2563eb',
    alignSelf: 'flex-start',
  },
  buttonText: { color: '#f9fafb', fontWeight: '600' },
});
