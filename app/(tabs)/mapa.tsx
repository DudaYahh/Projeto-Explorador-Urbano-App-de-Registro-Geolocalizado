import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function Mapa() {
  const router = useRouter();

  const [local, setLocal] = useState<any>(null);

  useEffect(() => {
    pegarLocal();
  }, []);

  async function pegarLocal() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permissão negada");
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLocal(location.coords);
  }

  if (!local) {
    return null;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.mapa}
        initialRegion={{
          latitude: local.latitude,
          longitude: local.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{
            latitude: local.latitude,
            longitude: local.longitude,
          }}
        />
      </MapView>

      <TouchableOpacity
        style={styles.botaoCamera}
        onPress={() => router.push("/camera")}
      >
        <Ionicons name="camera" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  mapa: {
    flex: 1,
  },

  botaoCamera: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#2F3542",
    width: 70,
    height: 70,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
