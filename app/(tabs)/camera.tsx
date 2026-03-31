import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function CameraTela() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const router = useRouter();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    requestPermission();
    return <View />;
  }

  async function tirarFoto() {
    if (cameraRef.current) {
      const foto = await cameraRef.current.takePictureAsync();

      router.push({
        pathname: "/registro",
        params: { foto: foto.uri },
      });
    }
  }

  return (
    <CameraView style={{ flex: 1 }} ref={cameraRef}>
      <View style={styles.botaoArea}>
        <TouchableOpacity style={styles.botao} onPress={tirarFoto} />
      </View>
    </CameraView>
  );
}

const styles = StyleSheet.create({
  botaoArea: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 40,
  },

  botao: {
    width: 80,
    height: 80,
    borderRadius: 50,
    backgroundColor: "#2F3542",
  },
});
