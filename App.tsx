import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

const Espelho = () => {
    const [permission, requestPermission] = useCameraPermissions();

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>Precisamos da sua permissão para usar a câmera</Text>
                <Button onPress={requestPermission} title="Conceder Permissão" />
            </View>
        );
    }

    return (
      <View style={styles.container}>
        <View style={styles.moldura}>
          <CameraView style={styles.camera} facing="front" />
        </View>
      </View>
    );
  }

export default Espelho;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',   
    },
    text: {
        fontSize: 18,
        marginBottom: 20,
    },
    camera: {
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent',
    },
    moldura: {
        position: 'absolute',
        top: 40,
        left: 40,
        right: 40,
        bottom: 40,
        borderWidth: 5,
        borderColor: 'rgb(230, 178, 250)',   
        borderRadius: 20,
    },
});